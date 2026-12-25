import { CheckCircle2, Clock, Package } from "lucide-react";
import { useState, type ReactElement } from "react";
import { Link } from "react-router";
import { orderService } from "../services/orderService";
import type { Order, PaymentMethod } from "../types/order";
import { formatCurrency } from "../utils/formatCurrency";

const FALLBACK_ORDER_IMAGE = "https://placehold.co/160x160?text=Product";

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  bank_transfer: "Transfer Bank",
  e_wallet: "E-Wallet",
  qris: "QRIS",
  cod: "Bayar di Tempat (COD)",
};

function formatOrderDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export default function OrdersPage(): ReactElement {
  // Membaca seluruh transaksi dari localStorage satu kali saat halaman dimuat
  const [orders, setOrders] = useState<Order[]>(() =>
    orderService.getAllOrders(),
  );

  // Mengubah status pesanan dari pending menjadi success dan menyinkronkan ke localStorage
  const handleCompletePayment = (orderId: string) => {
    const updatedOrders = orderService.updateOrderStatus(orderId, "success");
    setOrders(updatedOrders);
  };

  if (orders.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
          <Package size={36} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1>Belum Ada Pesanan</h1>
          <p className="max-w-md text-ink-secondary">
            Riwayat pesananmu masih kosong. Yuk mulai belanja dan selesaikan
            checkout pertamamu.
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
      <header className="flex flex-col gap-1">
        <h1>Riwayat Pesanan</h1>
        <p className="text-sm text-ink-secondary">
          {orders.length} transaksi tercatat
        </p>
      </header>

      <section aria-label="Daftar pesanan" className="flex flex-col gap-5">
        {orders.map((order) => {
          const isPending = order.status === "pending";

          return (
            <article
              key={order.id}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5"
            >
              {/* Header kartu pesanan: ID, tanggal, dan badge status */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-ink">
                    {order.id}
                  </span>
                  <span className="text-xs text-ink-muted">
                    {formatOrderDate(order.createdAt)} ·{" "}
                    {PAYMENT_LABELS[order.paymentMethod]}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    isPending
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {isPending ? (
                    <Clock size={14} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={14} aria-hidden="true" />
                  )}
                  {isPending ? "Pending" : "Berhasil"}
                </span>
              </div>

              {/* Daftar produk di dalam transaksi */}
              <ul className="flex flex-col gap-3">
                {order.items.map((item) => (
                  <li
                    key={`${order.id}-${item.productId}`}
                    className="flex items-center gap-3"
                  >
                    <Link
                      to={`/product/${item.productSlug}`}
                      className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-brand-soft"
                    >
                      <img
                        src={item.productImage || FALLBACK_ORDER_IMAGE}
                        alt={item.productName}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = FALLBACK_ORDER_IMAGE;
                        }}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${item.productSlug}`}
                        className="block truncate text-sm font-medium text-ink hover:text-brand-ink transition-colors"
                      >
                        {item.productName}
                      </Link>
                      {/* Diselaraskan dengan properti OrderItem di src/types/order.ts */}
                      <p className="text-xs text-ink-muted">
                        {item.quantity} × {formatCurrency(item.unitPrice)}
                      </p>
                    </div>

                    <span className="shrink-0 text-sm font-medium text-ink">
                      {formatCurrency(item.subtotal)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Ringkasan alamat, total, dan tombol bayar untuk pesanan pending */}
              <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="text-xs text-ink-secondary">
                  <p className="font-medium text-ink">
                    {order.shipping.recipientName} ({order.shipping.phoneNumber}
                    )
                  </p>
                  <p>
                    {order.shipping.fullAddress}, {order.shipping.city}{" "}
                    {order.shipping.postalCode}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <div className="text-left sm:text-right">
                    <span className="block text-xs text-ink-muted">
                      Total Tagihan ({order.totalItems} barang)
                    </span>
                    <span className="text-lg font-semibold text-ink">
                      {formatCurrency(order.totalAmount)}
                    </span>
                  </div>

                  {isPending && (
                    <button
                      type="button"
                      onClick={() => handleCompletePayment(order.id)}
                      className="rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-hover cursor-pointer"
                    >
                      Selesaikan Pembayaran
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
