import { ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";
import CartProductCard from "../components/CartProductCart";

import { delay } from "../utils/delay";
import CartPageSkeleton from "../components/Skeleton/CartPageSkeleton";

export default function CartPage(): ReactElement {
  // Mengambil daftar item keranjang dan fungsi kosongkan keranjang dari CartContext
  const { items, handleClear } = useCart();

  // State jeda untuk menampilkan skeleton saat halaman pertama kali dibuka
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isCancelled = false;

    const prepareCartPage = async () => {
      try {
        await delay();
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    prepareCartPage();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Tampilkan skeleton sebelum pengecekan empty state agar tidak berkedip
  if (isLoading) {
    return <CartPageSkeleton />;
  }

  // Menghitung total kuantitas dan total harga hanya saat data siap dirender
  const totalItems = items.reduce((sum, item) => sum + item.productQuantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.productPrice * item.productQuantity,
    0,
  );

  // Menampilkan empty state apabila belum ada barang di dalam keranjang
  if (items.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
          <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1>Keranjang Belanja Kosong</h1>
          <p className="text-ink-secondary max-w-md">
            Belum ada produk di keranjangmu. Yuk jelajahi katalog dan tambahkan
            barang favoritmu.
          </p>
        </div>
        <Link
          to="/"
          className="mt-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover"
        >
          Lihat Katalog
        </Link>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header halaman keranjang dan aksi kosongkan */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1>Keranjang Belanja</h1>
          <p className="text-sm text-ink-secondary">
            {totalItems} item dari {items.length} produk di keranjangmu
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
        >
          <Trash2 size={16} aria-hidden="true" />
          <span>Kosongkan Keranjang</span>
        </button>
      </header>

      {/* Layout utama: daftar item di kiri, ringkasan belanja di kanan pada layar besar */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        <section
          aria-label="Daftar item keranjang"
          className="flex flex-col gap-4 lg:col-span-2"
        >
          {items.map((item) => (
            <CartProductCard key={item.productId} item={item} />
          ))}
        </section>

        <aside
          aria-label="Ringkasan belanja"
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24"
        >
          <h2 className="text-lg font-semibold text-ink">Ringkasan Belanja</h2>

          <dl className="flex flex-col gap-2.5 border-y border-line py-4 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">
                Total Harga ({totalItems} barang)
              </dt>
              <dd className="font-medium text-ink">
                {formatCurrency(totalPrice)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">Ongkos Kirim</dt>
              <dd className="font-medium text-ink">Dihitung saat checkout</dd>
            </div>
          </dl>

          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-ink">Total Tagihan</span>
            <span className="text-xl font-semibold text-ink">
              {formatCurrency(totalPrice)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="flex w-full items-center justify-center rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover"
          >
            Lanjut ke Checkout
          </Link>

          <Link
            to="/"
            className="flex w-full items-center justify-center rounded-xl border border-line-strong bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            Lanjut Belanja
          </Link>
        </aside>
      </div>
    </div>
  );
}
