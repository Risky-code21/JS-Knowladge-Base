import { ChevronDown, Ghost, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { productService } from "../services/productService";
import type { Product } from "../types/product";
import { useDebounce } from "../hooks/useDebounce";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();

  // Ambil nilai "?category=..." dari URL (default ke "Semua")
  const activeCategory = searchParams.get("category") || "Semua";

  // Fitur untuk pencarian debounce dihalaman home page
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce(search, 100);

  const [filterPrice, setFilterPrice] = useState<string>("termurah");

  // Gabungkan "Semua" dengan daftar kategori unik dari data produk
  const categories = [
    "Semua",
    ...new Set(products.map((product) => product.category)),
  ];

  // Ubah query param di URL tanpa pindah halaman (siap dipakai untuk filter nanti)
  const handleSelectCategory = (category: string) => {
    if (category === "Semua") {
      setSearchParams({});
      return;
    }
    setSearchParams({ category });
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
    const loadDataProduct = async () => {
      const data = await productService.getProducts();
      setProducts(data);
    };

    loadDataProduct();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {/* Header judul halaman & total produk */}
      <header className="flex flex-col gap-1">
        <h1>Katalog Produk</h1>
        <p>{products.length} produk tersedia</p>
      </header>
      {/* Bar pencarian & dropdown urutkan harga (UI kerangka dulu) */}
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

        {/* Pakai defaultValue di <select> supaya React tidak komplain di console */}
        <div className="relative sm:w-52">
          <label htmlFor="sort-price" className="sr-only">
            Urutkan harga
          </label>

          <select
            id="sort-price"
            name="sort"
            // defaultValue="termurah" jika ini aktif, maka element menjadi uncontrolled element
            value={filterPrice} // jika ini aktif, maka element menjadi controlled element
            onChange={(event) => setFilterPrice(event.target.value)}
            className="w-full appearance-none rounded-lg border border-line bg-white py-2 pl-3 pr-10 text-sm text-gray-700 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          >
            <option value="termurah">Harga: Termurah</option>
            <option value="termahal">Harga: Termahal</option>
          </select>

          {/* Ikon Panah Kustom */}
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />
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
            />
          ))}
        </section>
      ) : (
        <section>
          <div className="flex flex-col gap-3 text-center items-center justify-center h-80 ">
            <Ghost size={120} strokeWidth={1} className="text-brand" />
            <h1>
              <span className="text-brand">{search || "Produk"}</span> tidak
              ditemukan
            </h1>
            <p>Uupsss.. Coba kata kunci lain ya!</p>
          </div>
        </section>
      )}
    </div>
  );
}
