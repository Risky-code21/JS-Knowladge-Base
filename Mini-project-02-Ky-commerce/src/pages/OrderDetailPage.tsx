import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  ReceiptText,
} from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { Link, useParams } from "react-router";
import { orderService } from "../services/orderService";
import type { Order, PaymentMethod } from "../types/order";
import { formatCurrency } from "../utils/formatCurrency";
import { delay } from "../utils/delay";
import OrderDetailSkeleton from "../components/Skeleton/OrderDetailSkeleton";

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

export default function OrderDetailPage(): ReactElement {
  const { orderId = "" } = useParams();

  // Membaca detail pesanan dari localStorage berdasarkan :orderId di URL
  const [order, setOrder] = useState<Order | null>(() =>
    orderService.getOrderById(orderId),
  );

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

  // Mengubah status pesanan dari pending menjadi success langsung di halaman detail
  const handleCompletePayment = () => {
    if (!order || order.status === "success") return;

    const updatedOrders = orderService.updateOrderStatus(order.id, "success");
    const updatedOrder =
      updatedOrders.find((item) => item.id === order.id) ?? null;
    setOrder(updatedOrder);
  };

  if (isLoading) return <OrderDetailSkeleton />;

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
        <Link
          to="/orders"
          className="mt-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover"
        >
          Kembali ke Riwayat Pesanan
        </Link>
      </section>
    );
  }

  const isPending = order.status === "pending";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      {/* Navigasi kembali ke daftar riwayat pesanan */}
      <div>
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-brand-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Kembali ke Riwayat Pesanan</span>
        </Link>
      </div>

      {/* Ringkasan status utama transaksi */}
      <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
              isPending
                ? "bg-amber-100 text-amber-800"
                : "bg-emerald-100 text-emerald-800"
            }`}
          >
            {isPending ? (
              <Clock size={24} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={24} aria-hidden="true" />
            )}
          </div>

          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl font-semibold text-ink">
              {isPending ? "Menunggu Pembayaran" : "Pesanan Berhasil"}
            </h1>
            <p className="text-sm text-ink-secondary">
              {isPending
                ? "Selesaikan pembayaran untuk memproses pesanan ini."
                : "Pembayaran telah diterima dan pesananmu sudah tercatat."}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
            isPending
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {isPending ? "Pending" : "Berhasil"}
        </span>
      </section>

      {/* Informasi transaksi & pengiriman */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5 text-sm">
          <div className="flex items-center gap-2 font-semibold text-ink">
            <ReceiptText size={16} aria-hidden="true" />
            <h2>Informasi Transaksi</h2>
          </div>
          <dl className="flex flex-col gap-1.5 pt-1 text-xs sm:text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">ID Pesanan</dt>
              <dd className="font-medium text-ink">{order.id}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">Tanggal</dt>
              <dd className="font-medium text-ink">
                {formatOrderDate(order.createdAt)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">Pembayaran</dt>
              <dd className="font-medium text-ink">
                {PAYMENT_LABELS[order.paymentMethod]}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5 text-sm">
          <div className="flex items-center gap-2 font-semibold text-ink">
            <MapPin size={16} aria-hidden="true" />
            <h2>Alamat Pengiriman</h2>
          </div>
          <div className="flex flex-col gap-0.5 pt-1 text-xs text-ink-secondary sm:text-sm">
            <p className="font-medium text-ink">
              {order.shipping.recipientName}
            </p>
            <p>{order.shipping.phoneNumber}</p>
            <p>
              {order.shipping.fullAddress}, {order.shipping.city}{" "}
              {order.shipping.postalCode}
            </p>
          </div>
        </div>
      </section>

      {/* Daftar produk di dalam pesanan (setiap item bisa diklik ke ProductDetailPage) */}
      <section
        aria-label="Produk dalam pesanan"
        className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-ink">
          Rincian Produk ({order.totalItems} barang)
        </h2>

        <ul className="flex flex-col gap-3">
          {order.items.map((item) => (
            <li
              key={`${order.id}-${item.productId}`}
              className="flex items-center gap-3 rounded-xl border border-line p-3 transition-colors hover:bg-surface-muted"
            >
              <Link
                to={`/product/${item.productSlug}`}
                className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-brand-soft"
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
                <small className="text-ink-muted">{item.productCategory}</small>
                <Link
                  to={`/product/${item.productSlug}`}
                  className="block truncate text-sm font-semibold text-ink transition-colors hover:text-brand-ink"
                >
                  {item.productName}
                </Link>
                <p className="text-xs text-ink-muted">
                  {item.quantity} × {formatCurrency(item.unitPrice)}
                </p>
              </div>

              <span className="shrink-0 text-sm font-semibold text-ink">
                {formatCurrency(item.subtotal)}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="block text-xs text-ink-muted">Total Tagihan</span>
            <span className="text-xl font-semibold text-ink">
              {formatCurrency(order.totalAmount)}
            </span>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            {isPending && (
              <button
                type="button"
                onClick={handleCompletePayment}
                className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover cursor-pointer"
              >
                Selesaikan Pembayaran
              </button>
            )}
            <Link
              to="/"
              className="flex items-center justify-center rounded-xl border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
            >
              Lanjut Belanja
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
