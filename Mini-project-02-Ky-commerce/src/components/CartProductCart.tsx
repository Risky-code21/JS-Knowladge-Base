import { Minus, Plus, Trash2 } from "lucide-react";
import type { ReactElement } from "react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/cart";
import { formatCurrency } from "../utils/formatCurrency";

// Fallback gambar terpusat agar konsisten dengan komponen kartu lain jika URL gagal dimuat
const FALLBACK_CART_IMAGE = "https://placehold.co/300x300?text=Product";

interface CartProductCardProps {
  // Menerima satu objek CartItem penuh dari array items milik CartContext
  item: CartItem;
}

export default function CartProductCard({
  item,
}: CartProductCardProps): ReactElement {
  // Mengambil fungsi mutasi keranjang langsung dari CartContextProvider melalui custom hook useCart
  const { handleUpdate, handleDelete } = useCart();

  // Menghitung subtotal baris langsung saat render tanpa state tambahan
  const subtotal = item.productPrice * item.productQuantity;
  // Membatasi tombol kurang dan tambah agar kuantitas tetap berada di rentang 1 sampai productStock
  const isMinQuantity = item.productQuantity <= 1;
  const isMaxQuantity = item.productQuantity >= item.productStock;

  // Menurunkan kuantitas item melalui CartContext
  const handleDecrease = () => {
    if (isMinQuantity) return;
    handleUpdate(item.productId, item.productQuantity - 1);
  };

  // Menaikkan kuantitas item selama belum mencapai batas stok
  const handleIncrease = () => {
    if (isMaxQuantity) return;
    handleUpdate(item.productId, item.productQuantity + 1);
  };

  // Menghapus satu item dari state keranjang sekaligus localStorage melalui CartContext
  const handleRemove = () => {
    handleDelete(item.productId);
  };

  return (
    <article className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-line bg-surface transition-colors">
      <Link
        to={`/product/${item.productSlug}`}
        aria-label={`Lihat detail ${item.productName}`}
        className="block h-28 w-full sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-xl bg-brand-soft border border-line"
      >
        <img
          src={item.productImage || FALLBACK_CART_IMAGE}
          alt={item.productName}
          // Menutup event onError agar URL fallback yang ikut gagal tidak memicu loop tak terbatas
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_CART_IMAGE;
          }}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1 min-w-0">
            <small className="text-ink-muted">{item.productCategory}</small>
            <h3 className="text-base sm:text-lg font-semibold text-ink">
              <Link
                to={`/product/${item.productSlug}`}
                className="hover:text-brand-ink transition-colors line-clamp-2"
              >
                {item.productName}
              </Link>
            </h3>
            <p className="text-sm text-ink-secondary">
              Harga satuan:{" "}
              <span className="font-medium text-ink">
                {formatCurrency(item.productPrice)}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Hapus ${item.productName} dari keranjang`}
            className="shrink-0 p-2 rounded-xl border border-line-strong text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer"
          >
            <Trash2 size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-4 px-3 py-1.5 rounded-xl border border-line bg-surface">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={isMinQuantity}
                aria-label={`Kurangi jumlah ${item.productName}`}
                className="text-ink disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <Minus size={16} aria-hidden="true" />
              </button>

              <span className="min-w-5 text-center text-sm font-semibold text-ink">
                {item.productQuantity}
              </span>

              <button
                type="button"
                onClick={handleIncrease}
                disabled={isMaxQuantity}
                aria-label={`Tambah jumlah ${item.productName}`}
                className="text-ink disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>

            <span className="text-xs sm:text-sm text-ink-muted">
              Stok: {item.productStock}
            </span>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-xs text-ink-muted">Subtotal</span>
            <span className="text-base sm:text-lg font-semibold text-ink">
              {formatCurrency(subtotal)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
