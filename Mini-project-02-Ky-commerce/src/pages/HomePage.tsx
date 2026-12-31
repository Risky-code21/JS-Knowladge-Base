import { Check, ChevronDown, Ghost, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useDebounce } from "../hooks/useDebounce";
import { productService } from "../services/productService";
import type { CartItem } from "../types/cart";
import type { Product } from "../types/product";
import { delay } from "../utils/delay";
import HomePageSkeleton from "../components/Skeleton/HomePageSkeleton";

// Opsi pengurutan harga untuk dropdown kustom
const SORT_OPTIONS = [
  { value: "termurah", label: "Harga: Termurah" },
  { value: "termahal", label: "Harga: Termahal" },
] as const;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  // Mengambil status login agar aksi tambah ke keranjang dari katalog tetap konsisten dengan alur auth
  const { isLogin } = useAuth();
  // Mengambil daftar item keranjang dan handler tambah dari CartContext
  const { items: cartItems, handleAdd } = useCart();

  // State pesan feedback singkat setelah user menekan tombol tambah ke keranjang
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // Ambil nilai "?category=..." dari URL (default ke "Semua")
  const activeCategory = searchParams.get("category") || "Semua";

  // Fitur untuk pencarian debounce dihalaman home page
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce(search, 100);

  const [filterPrice, setFilterPrice] = useState<string>("termurah");
  // State untuk membuka/menutup dropdown pengurutan harga kustom
  const [isSortOpen, setIsSortOpen] = useState<boolean>(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  const activeSortLabel =
    SORT_OPTIONS.find((option) => option.value === filterPrice)?.label ??
    "Harga: Termurah";

  // Gabungkan "Semua" dengan daftar kategori unik dari data produk
  const categories = [
    "Semua",
    ...new Set(products.map((product) => product.category)),
  ];

  // Ubah query param di URL tanpa pindah halaman
  const handleSelectCategory = (category: string) => {
    if (category === "Semua") {
      setSearchParams({});
      return;
    }
    setSearchParams({ category });
  };

  // Satu handler terpusat untuk menambahkan 1 item produk dari kartu katalog ke keranjang
  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) return;

    if (!isLogin) {
      navigate("/login", { state: { from: location }, replace: true });
      return;
    }

    const existingItem = cartItems.find(
      (item) => item.productId === product.id,
    );
    const existingQty = existingItem?.productQuantity ?? 0;

    if (existingQty >= product.stock) {
      setFeedbackMessage(
        `Jumlah "${product.name}" di keranjang sudah mencapai batas stok.`,
      );
      return;
    }

    const cartPayload: CartItem = {
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      productCategory: product.category,
      productImage: product.image,
      productPrice: product.price,
      productQuantity: 1,
      productStock: product.stock,
    };

    handleAdd(cartPayload);
    setFeedbackMessage(`"${product.name}" ditambahkan ke keranjang.`);
  };

  // Data produk yang sudah difilter berdasarkan hasil pencarian yang di debounce
  const filtredProducts = products
    .filter((product) => {
      // Filter berdasarkan category
      const matchesCategory =
        activeCategory === "Semua" || product.category === activeCategory;

      // Filter berdasarkan kecocokan string debounce value dengan string product name
      const matchesSearch = product.name
        .toLowerCase()
        .trim()
        .includes(debouncedSearch.toLowerCase().trim());

      // Data product yang lolos hanya yang lolos seluruh seleksi diatas
      return matchesCategory && matchesSearch;
    })
    // Menggunakan metode toSorted untuk melakukan sorting harga kemudian menyandingkannya dengan nilai state
    .toSorted((a, b) => {
      if (filterPrice === "termurah") {
        return a.price - b.price;
      }

      if (filterPrice === "termahal") {
        return b.price - a.price;
      }

      return 0;
    });

  // Helper styling pill kategori aktif vs non-aktif (pakai token tema)
  const getCategoryStyle = (category: string): string =>
    activeCategory === category
      ? "bg-brand text-on-brand border-brand"
      : "bg-surface text-ink-secondary border-line-strong hover:bg-surface-muted hover:text-ink";

  useEffect(() => {
    let isCancelled = false;

    const loadProducts = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        await delay(); // otomatis memakai SIMULATED_DELAY_MS dari src/utils/delay.ts
        // Ganti nama method di bawah sesuai method katalog di productService.ts kamu
        const data = await productService.getProducts();
        if (isCancelled) return;

        setProducts(data);
      } catch (error) {
        if (isCancelled) return;
        console.error("Gagal memuat katalog produk:", error);
        setErrorMessage(
          "Gagal memuat katalog produk. Silakan muat ulang halaman.",
        );
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Membersihkan pesan feedback secara otomatis setelah 3 detik
  useEffect(() => {
    if (!feedbackMessage) return;
    const timer = window.setTimeout(() => setFeedbackMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [feedbackMessage]);

  // Menutup dropdown kustom saat pengguna klik di luar elemen atau menekan tombol Escape
  useEffect(() => {
    if (!isSortOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSortOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortOpen]);

  if (isLoading) {
    return <HomePageSkeleton />;
  }

  if (errorMessage) {
    return (
      <section className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <p className="font-medium text-ink">{errorMessage}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover cursor-pointer"
        >
          Muat Ulang
        </button>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header judul halaman & total produk */}
      <header className="flex flex-col gap-1">
        <h1>Katalog Produk</h1>
        <p>{products.length} produk tersedia</p>
      </header>

      {/* Bar pencarian & custom dropdown urutkan harga */}
      <section
        aria-label="Pencarian dan pengurutan produk"
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <label htmlFor="search-product" className="sr-only">
            Cari produk
          </label>
          <Search
            size={18}
            aria-hidden="true"
            className="absolute top-1/2 -translate-y-1/2 left-4 text-ink-muted pointer-events-none"
          />
          {/* Pakai pl-11 supaya teks tidak nabrak ikon Search */}
          <input
            id="search-product"
            type="search"
            placeholder="Cari nama produk..."
            className="pl-11 py-2.5"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {/* Custom dropdown urutkan harga */}
        <div ref={sortDropdownRef} className="relative sm:w-52">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isSortOpen}
            aria-label="Urutkan harga produk"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors cursor-pointer ${
              isSortOpen
                ? "border-brand ring-1 ring-brand"
                : "border-line-strong hover:bg-surface-muted"
            }`}
          >
            <span className="truncate">{activeSortLabel}</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-ink-muted transition-transform duration-200 ${
                isSortOpen ? "rotate-180 text-brand-ink" : ""
              }`}
            />
          </button>

          {isSortOpen && (
            <ul
              role="listbox"
              aria-label="Pilihan urutan harga"
              className="absolute right-0 z-10 mt-2 w-full overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lg"
            >
              {SORT_OPTIONS.map((option) => {
                const isSelected = filterPrice === option.value;
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setFilterPrice(option.value);
                        setIsSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-brand-soft font-semibold text-brand-ink"
                          : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && (
                        <Check
                          size={16}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Pill filter kategori (pakai <button> biar lebih semantik & ramah keyboard) */}
      <div
        role="group"
        aria-label="Filter kategori produk"
        className="flex flex-wrap gap-2 items-center"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleSelectCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-pointer ${getCategoryStyle(category)}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menampilkan notifikasi singkat saat produk ditambahkan ke keranjang */}
      {feedbackMessage && (
        <p
          role="status"
          className="rounded-xl border border-brand bg-brand-soft px-4 py-2.5 text-sm font-medium text-brand-ink"
        >
          {feedbackMessage}
        </p>
      )}

      {/* Grid utama katalog produk */}
      {filtredProducts.length > 0 ? (
        <section
          aria-label="Daftar produk"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtredProducts.map((product) => (
            <ProductCard
              key={product.id}
              slug={product.slug}
              imagePath={product.image}
              productName={product.name}
              productPrice={product.price}
              productCategory={product.category}
              productDesc={product.description}
              productStok={product.stock}
              // Meneruskan handler tambah ke keranjang agar tombol di kartu produk tetap memakai satu fungsi terpusat
              onAddToCart={() => handleAddToCart(product)}
            />
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
            <Ghost size={36} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1.5">
            <h1>
              <span className="text-brand-ink">{search || "Produk"}</span> tidak
              ditemukan
            </h1>
            <p className="text-ink-secondary max-w-md">
              Uupsss.. Coba kata kunci lain atau ubah filter kategori ya!
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
