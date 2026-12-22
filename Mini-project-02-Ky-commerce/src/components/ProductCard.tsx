import { Plus } from "lucide-react";
import type { ReactElement } from "react";
import { Link } from "react-router";
import { formatCurrency } from "../utils/formatCurrency";

// Biasakan untuk membuat type interface tersendiri untuk element yang memerlukan props
interface ProductCardProps {
  slug?: string;
  imagePath?: string;
  productName?: string;
  productPrice?: number;
  productCategory?: string;
  productDesc?: string;
  productStok?: number;
  // Callback opsional dari parent untuk memicu aksi tambah ke keranjang dari kartu katalog
  onAddToCart?: () => void;
}

export default function ProductCard({
  // Memberikan nilai default untuk props untuk memastikan fallback jika nilai tidak disediakan oleh pemanggil element
  slug = "slug",
  imagePath,
  productName = "Product",
  productPrice = 0,
  productCategory = "Category",
  productDesc = "Description",
  productStok = 0,
  onAddToCart,
}: ProductCardProps): ReactElement {
  const isOutOfStock = productStok <= 0;

  // Menjaga agar aksi tidak berjalan saat stok habis dan mengabaikan pemanggilan jika prop belum diteruskan
  const handleCartClick = () => {
    if (isOutOfStock) return;
    onAddToCart?.();
  };

  return (
    <article className="rounded-2xl overflow-hidden flex flex-col border border-line bg-surface col-span-1 transition-colors">
      <Link
        to={`/product/${slug}`}
        aria-label={`Lihat detail ${productName}`}
        className="block h-40 bg-brand-soft overflow-hidden"
      >
        <img
          src={imagePath || "https://placehold.co/400x300?text=Product"}
          alt={productName}
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="flex flex-col flex-1 justify-between gap-6 p-4">
        <header className="flex flex-col gap-1.5">
          <small>{productCategory}</small>
          <h4 className="text-lg">
            <Link
              to={`/product/${slug}`}
              aria-label={`Lihat detail ${productName}`}
              className="hover:text-brand-ink transition-colors"
            >
              {productName}
            </Link>
          </h4>
          <h2>{formatCurrency(productPrice)}</h2>
          <p className="text-sm line-clamp-2">{productDesc}</p>
        </header>

        <div className="flex items-center justify-between pt-3 border-t border-line">
          <span className="text-sm text-ink-secondary">
            Stok: {productStok}
          </span>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleCartClick}
            aria-label={`Tambah ${productName} ke keranjang`}
            className="flex gap-1.5 items-center justify-center text-sm font-medium py-2 px-3 rounded-xl border border-brand text-brand-ink transition-colors hover:bg-brand hover:text-on-brand disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <Plus size={18} aria-hidden="true" />
            <span>{isOutOfStock ? "Habis" : "Keranjang"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
