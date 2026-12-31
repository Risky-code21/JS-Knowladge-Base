import { CheckCircle2, Clock, Package } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { Link, useNavigate } from "react-router";
import { orderService } from "../services/orderService";
import type { Order, OrderStatus, PaymentMethod } from "../types/order";
import { formatCurrency } from "../utils/formatCurrency";
import { delay } from "../utils/delay";
import OrdersPageSkeleton from "../components/Skeleton/OrderPageSkeleton";

const FALLBACK_ORDER_IMAGE = "https://placehold.co/160x160?text=Product";

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  bank_transfer: "Transfer Bank",
  e_wallet: "E-Wallet",
  qris: "QRIS",
  cod: "Bayar di Tempat (COD)",
};

type OrderFilter = "all" | OrderStatus;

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
  const navigate = useNavigate();

  // Membaca seluruh transaksi dari localStorage satu kali saat halaman dimuat
  const [orders, setOrders] = useState<Order[]>(() =>
    orderService.getAllOrders(),
  );
  // State untuk tab filter aktif: "all" | "pending" | "success"
  const [activeTab, setActiveTab] = useState<OrderFilter>("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isCancelled = false;

    const prepareOrderPage = async () => {
      try {
        await delay();
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    prepareOrderPage();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Menghitung jumlah pesanan per status langsung saat render untuk badge di tab
  const pendingCount = orders.filter(
    (order) => order.status === "pending",
  ).length;
  const successCount = orders.filter(
    (order) => order.status === "success",
  ).length;

  const tabs: { id: OrderFilter; label: string; count: number }[] = [
    { id: "all", label: "Semua", count: orders.length },
    { id: "pending", label: "Pending", count: pendingCount },
    { id: "success", label: "Berhasil", count: successCount },
  ];

  // Menyaring daftar pesanan sesuai tab yang sedang aktif
  const filteredOrders =
    activeTab === "all"
      ? orders
      : orders.filter((order) => order.status === activeTab);

  // Mengubah status pesanan dari pending menjadi success, menyinkronkan ke localStorage, lalu arahkan ke halaman sukses
  const handleCompletePayment = (orderId: string) => {
    const updatedOrders = orderService.updateOrderStatus(orderId, "success");
    setOrders(updatedOrders);
    navigate(`/checkoutsuccess/${orderId}`);
  };

  if (isLoading) return <OrdersPageSkeleton />;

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

      {/* Tab filter status pesanan */}
      <div
        role="tablist"
        aria-label="Filter status pesanan"
        className="flex flex-wrap gap-2 border-b border-line pb-3"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? "border-brand bg-brand text-on-brand"
                  : "border-line-strong bg-surface text-ink-secondary hover:bg-surface-muted hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  isActive
                    ? "bg-white/20 text-on-brand"
                    : "bg-brand-soft text-brand-ink"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daftar pesanan sesuai tab aktif */}
      {filteredOrders.length === 0 ? (
        <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface py-14 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
            {activeTab === "pending" ? (
              <Clock size={28} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
            )}
          </div>
          <p className="font-medium text-ink">
            Tidak ada pesanan berstatus{" "}
            {activeTab === "pending" ? "Pending" : "Berhasil"}.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className="text-sm font-medium text-brand-ink hover:underline cursor-pointer"
          >
            Tampilkan semua pesanan
          </button>
        </section>
      ) : (
        <section aria-label="Daftar pesanan" className="flex flex-col gap-5">
          {filteredOrders.map((order) => {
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
                      {/* Ubah link gambar dan nama produk di OrdersPage agar mengarah ke OrderDetailPage */}
                      <Link
                        to={`/orders/${order.id}`}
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
                          to={`/orders/${order.id}`}
                          className="block truncate text-sm font-medium text-ink transition-colors hover:text-brand-ink"
                        >
                          {item.productName}
                        </Link>
                        <p className="text-xs text-ink-muted">
                          {item.quantity} × {formatCurrency(item.unitPrice)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Ringkasan alamat, total, dan tombol bayar untuk pesanan pending */}
                <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="text-xs text-ink-secondary">
                    <p className="font-medium text-ink">
                      {order.shipping.recipientName} (
                      {order.shipping.phoneNumber})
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
      )}
    </div>
  );
}
