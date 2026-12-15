import { Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { productService } from "../services/productService";
import type { Product } from "../types/product";
import { formatCurrency } from "../utils/formatCurrency";

const FALLBACK_IMAGE = "https://placehold.co/800x500?text=Product";

export default function ProductDetailPage() {
  const { slug = "" } = useParams();
  const [product, setProduct] = useState<Product>();
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string>();

  const handleChangeImage = (image: string) => {
    setActiveImage(image);
  };

  useEffect(() => {
    const loadPageData = async () => {
      setIsLoading(true);
      setQuantity(1);

      const currentProduct = await productService.getProductBySlug(slug);
      setProduct(currentProduct);

      if (currentProduct) {
        const related = await productService.getRelatedProducts(
          currentProduct.id,
          6,
        );
        setRelatedProducts(related);
      }

      setActiveImage(currentProduct?.image);
      setIsLoading(false);
    };

    loadPageData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  // Menampilkan loading saat sedang melakukan fetching data
  if (isLoading) {
    return <p className="py-12 text-center">Memuat detail produk...</p>;
  }

  // Mengembalikan fallback page jika data product yang dicari melalui search param tidak tersedia
  if (!product) {
    return (
      <div className="py-16 text-center flex flex-col items-center gap-4">
        <h1>Produk tidak ditemukan</h1>
        <p>Produk yang kamu cari mungkin sudah dihapus atau URL salah.</p>
        <Link to="/" className="btn-brand">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const formatedUnitPrice = formatCurrency(product.price);
  const formattedTotalPrice = formatCurrency(product.price * quantity);

  return (
    <article className="flex flex-col gap-6">
      {/* Galeri Foto Utama (Statis: menampilkan cover utama) */}
      <div className="h-80 sm:h-96 bg-brand-soft overflow-hidden rounded-2xl border border-line">
        <img
          src={activeImage || FALLBACK_IMAGE}
          alt={product.name}
          id="image-banner"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnail Galeri (Statis: siap disambungkan onClick di Slot 1) */}
      {product.images?.length > 0 && (
        <div
          role="group"
          aria-label="Galeri foto produk"
          className="flex gap-3 items-center w-full overflow-x-auto pb-1"
        >
          {product.images.map((image, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Lihat foto ${product.name} ke-${index + 1}`}
              className={`h-24 w-24 shrink-0 bg-brand-soft overflow-hidden rounded-xl border transition-colors cursor-pointer ${activeImage === image ? "border-brand" : "border-line hover:border-brand"}`}
              onClick={() => handleChangeImage(image)}
            >
              <img
                src={image}
                alt={`${product.name} tampilan ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Header Informasi Produk */}
      <header className="flex flex-col gap-2 mt-2">
        <span className="bg-brand-soft text-brand-ink font-medium rounded-full py-1 px-4 text-sm w-fit">
          {product.category}
        </span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
      </header>

      {/* Spesifikasi Teknis */}
      {/* Menggunakan semantic tag khusus untuk looping pada object entries */}
      {product.specifications && (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 border-y border-line text-sm">
          {Object.entries(product.specifications).map(([key, value]) => (
            <div key={key} className="flex flex-col gap-0.5">
              <dt className="text-ink-muted">{key}</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Kartu Harga & Stepper Jumlah (Statis: default 1 item, siap disambungkan di Slot 2) */}
      <section aria-label="Pembelian produk" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5 p-4 rounded-2xl border border-line bg-surface">
          <p className="text-sm">
            Harga satuan{" "}
            <span className="font-semibold text-ink">{formatedUnitPrice}</span>
          </p>
          <h2 className="text-3xl sm:text-4xl">
            {quantity <= 0 ? formatedUnitPrice : formattedTotalPrice}
          </h2>
          <p className="text-sm">
            {isOutOfStock ? 0 : quantity} item × {formatedUnitPrice}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-ink">Jumlah</span>
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-6 px-4 py-2.5 rounded-xl border border-line bg-surface">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                disabled={isOutOfStock || quantity <= 1}
                className="text-ink disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                onClick={() => setQuantity(quantity <= 1 ? 1 : quantity - 1)}
              >
                <Minus size={18} aria-hidden="true" />
              </button>

              <span className="font-semibold text-ink min-w-5 text-center">
                {isOutOfStock ? 0 : quantity}
              </span>

              <button
                type="button"
                aria-label="Tambah jumlah"
                disabled={isOutOfStock || quantity >= product.stock}
                className="text-ink disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                onClick={() =>
                  setQuantity(
                    quantity >= product.stock ? product.stock : quantity + 1,
                  )
                }
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-ink-muted">
              Stok tersedia:{" "}
              <span className="font-medium text-ink">{product.stock}</span>
            </p>
          </div>
        </div>

        {/* Tombol Aksi Transaksi (Statis: siap disambungkan ke CartContext nanti) */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            disabled={isOutOfStock}
            className="flex items-center justify-center p-4 w-full rounded-xl bg-surface border border-brand text-brand-ink font-semibold transition-colors hover:bg-surface-muted disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            Tambahkan ke Keranjang
          </button>
          <button
            type="button"
            disabled={isOutOfStock}
            className="flex items-center justify-center p-4 w-full rounded-xl bg-brand hover:bg-brand-hover text-on-brand font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            {isOutOfStock ? "Stok Habis" : "Beli Langsung"}
          </button>
        </div>
      </section>

      {/* Rekomendasi Produk Lainnya */}
      {/* Menambahkan fallback jika  product yang tersedia mendadak kosong atau mengalami error saat fetching data */}
      {relatedProducts.length > 0 && (
        <section
          aria-label="Produk lainnya"
          className="flex flex-col mt-6 gap-4"
        >
          <h2>Produk Lainnya</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                slug={product.slug}
                imagePath={product.image}
                productName={product.name}
                productPrice={product.price}
                productDesc={product.shortDescription}
                productStok={product.stock}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
