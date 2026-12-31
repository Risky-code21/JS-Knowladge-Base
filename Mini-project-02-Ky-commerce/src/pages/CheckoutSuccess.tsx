import { CheckCircle2, Clock, Package, ReceiptText } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { Link, useParams } from "react-router";
import { orderService } from "../services/orderService";
import type { PaymentMethod } from "../types/order";
import { formatCurrency } from "../utils/formatCurrency";
import { delay } from "../utils/delay";
import CheckoutSuccessSkeleton from "../components/Skeleton/CheckoutSuccessSkeleton";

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

export default function checkoutSuccessPage(): ReactElement {
  const { orderId = "" } = useParams();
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
  // Mengambil detail pesanan dari localStorage berdasarkan ID di URL
  const order = orderService.getOrderById(orderId);

  if (isLoading) return <CheckoutSuccessSkeleton />;

  if (!order) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
          <Package size={36} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1>Pesanan Tidak Ditemukan</h1>
          <p className="max-w-md text-ink-secondary">
            Data transaksi dengan ID tersebut tidak tersedia atau sudah dihapus.
          </p>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/orders"
            className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover"
          >
            Lihat Riwayat Pesanan
          </Link>
          <Link
            to="/"
            className="rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            Kembali ke Katalog
          </Link>
        </div>
      </section>
    );
  }

  const isPending = order.status === "pending";

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-6">
      {/* Header status transaksi */}
      <section className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-6 text-center">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full ${
            isPending
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {isPending ? (
            <Clock size={32} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <CheckCircle2 size={32} strokeWidth={1.75} aria-hidden="true" />
          )}
        </div>

        <div className="flex flex-col gap-1">
          <h1>{isPending ? "Pesanan Tersimpan" : "Pesanan Berhasil!"}</h1>
          <p className="text-sm text-ink-secondary">
            {isPending
              ? "Pesananmu menunggu pembayaran. Kamu bisa menyelesaikannya kapan saja di Riwayat Pesanan."
              : "Terima kasih sudah berbelanja di Ky commerce. Pesananmu sedang diproses."}
          </p>
        </div>

        <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-xs font-semibold text-brand-ink">
          <ReceiptText size={14} aria-hidden="true" />
          <span>{order.id}</span>
        </div>
      </section>

      {/* Ringkasan detail pesanan */}
      <section
        aria-label="Detail pesanan"
        className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-sm">
          <span className="text-ink-muted">
            {formatOrderDate(order.createdAt)}
          </span>
          <span className="font-medium text-ink">
            {PAYMENT_LABELS[order.paymentMethod]}
          </span>
        </div>

        <ul className="flex flex-col gap-3 text-sm">
          {order.items.map((item) => (
            <li
              key={`${order.id}-${item.productId}`}
              className="flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-ink">
                  {item.productName}
                </p>
                <p className="text-xs text-ink-muted">
                  {item.quantity} × {formatCurrency(item.unitPrice)}
                </p>
              </div>
              <span className="shrink-0 font-medium text-ink">
                {formatCurrency(item.subtotal)}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 border-t border-line pt-4 text-sm">
          <div className="text-xs text-ink-secondary">
            <p className="font-medium text-ink">
              {order.shipping.recipientName} ({order.shipping.phoneNumber})
            </p>
            <p>
              {order.shipping.fullAddress}, {order.shipping.city}{" "}
              {order.shipping.postalCode}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2">
            <span className="font-semibold text-ink">
              Total Tagihan ({order.totalItems} barang)
            </span>
            <span className="text-xl font-semibold text-ink">
              {formatCurrency(order.totalAmount)}
            </span>
          </div>
        </div>
      </section>

      {/* Tombol navigasi lanjutan */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/orders"
          className="flex flex-1 items-center justify-center rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover"
        >
          Lihat Riwayat Pesanan
        </Link>
        <Link
          to="/"
          className="flex flex-1 items-center justify-center rounded-xl border border-line-strong bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
        >
          Lanjut Belanja
        </Link>
      </div>
    </div>
  );
}
