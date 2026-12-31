import { Check, ChevronDown } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactElement,
} from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import {
  checkoutSchema,
  type CheckoutFormValues,
} from "../schemas/checkoutSchema";
import { orderService } from "../services/orderService";
import {
  mapCartItemsToOrderItems,
  type Order,
  type OrderStatus,
  type PaymentMethod,
} from "../types/order";
import { formatCurrency } from "../utils/formatCurrency";
import { delay } from "../utils/delay";
import CheckoutPageSkeleton from "../components/Skeleton/CheckoutPageSkeleton";

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: "bank_transfer", label: "Transfer Bank" },
  { value: "e_wallet", label: "E-Wallet (GoPay / OVO / Dana)" },
  { value: "qris", label: "QRIS" },
  { value: "cod", label: "Bayar di Tempat (COD)" },
];

type FormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export default function CheckoutPage(): ReactElement {
  const navigate = useNavigate();
  const { items, handleClear } = useCart();

  const [formData, setFormData] = useState<CheckoutFormValues>({
    recipientName: "",
    phoneNumber: "",
    fullAddress: "",
    city: "",
    postalCode: "",
    paymentMethod: "bank_transfer",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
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

  const paymentDropdownRef = useRef<HTMLDivElement>(null);

  const activePaymentLabel =
    PAYMENT_OPTIONS.find((option) => option.value === formData.paymentMethod)
      ?.label ?? "Pilih metode pembayaran";

  const totalItems = items.reduce((sum, item) => sum + item.productQuantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.productPrice * item.productQuantity,
    0,
  );

  // Menutup dropdown metode pembayaran saat klik di luar area atau menekan Escape
  useEffect(() => {
    if (!isPaymentOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        paymentDropdownRef.current &&
        !paymentDropdownRef.current.contains(event.target as Node)
      ) {
        setIsPaymentOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPaymentOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPaymentOpen]);

  // Menghapus pesan error pada field yang sedang diperbaiki pengguna
  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CheckoutFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Fungsi tunggal untuk memvalidasi form lalu menyimpan order sebagai pending atau success
  const handleCreateOrder = (status: OrderStatus) => {
    const result = checkoutSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        recipientName: fieldErrors.recipientName?.[0],
        phoneNumber: fieldErrors.phoneNumber?.[0],
        fullAddress: fieldErrors.fullAddress?.[0],
        city: fieldErrors.city?.[0],
        postalCode: fieldErrors.postalCode?.[0],
        paymentMethod: fieldErrors.paymentMethod?.[0],
      });
      return;
    }

    const validData = result.data;
    const orderItems = mapCartItemsToOrderItems(items);

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status,
      paymentMethod: validData.paymentMethod,
      shipping: {
        recipientName: validData.recipientName,
        phoneNumber: validData.phoneNumber,
        fullAddress: validData.fullAddress,
        city: validData.city,
        postalCode: validData.postalCode,
      },
      items: orderItems,
      totalItems,
      totalAmount,
    };

    orderService.createOrder(newOrder);
    handleClear();
    navigate(
      status === "success" ? `/checkoutsuccess/${newOrder.id}` : "/orders",
      {
        replace: true,
      },
    );
  };

  if (isLoading) return <CheckoutPageSkeleton />;

  if (items.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <h1>Tidak Ada Barang untuk Checkout</h1>
        <p className="text-ink-secondary">
          Keranjangmu masih kosong. Tambahkan produk dulu sebelum melakukan
          checkout.
        </p>
        <Link
          to="/"
          className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-on-brand hover:bg-brand-hover transition-colors"
        >
          Kembali ke Katalog
        </Link>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1>Checkout</h1>
        <p className="text-sm text-ink-secondary">
          Lengkapi alamat pengiriman dan pilih metode pembayaran.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleCreateOrder("success");
          }}
          noValidate
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:col-span-2"
        >
          <h2 className="text-lg font-semibold text-ink">
            Informasi Pengiriman
          </h2>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="recipientName"
              className="text-sm font-medium text-ink"
            >
              Nama Penerima
            </label>
            <input
              id="recipientName"
              name="recipientName"
              type="text"
              value={formData.recipientName}
              onChange={handleChange}
              placeholder="Contoh: Putu Risky"
            />
            {errors.recipientName && (
              <p className="text-xs text-red-600">{errors.recipientName}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="phoneNumber"
              className="text-sm font-medium text-ink"
            >
              Nomor Telepon
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Contoh: 081234567890"
            />
            {errors.phoneNumber && (
              <p className="text-xs text-red-600">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="fullAddress"
              className="text-sm font-medium text-ink"
            >
              Alamat Lengkap
            </label>
            <textarea
              id="fullAddress"
              name="fullAddress"
              rows={3}
              value={formData.fullAddress}
              onChange={handleChange}
              placeholder="Nama jalan, nomor rumah, RT/RW, patokan..."
              className="rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
            {errors.fullAddress && (
              <p className="text-xs text-red-600">{errors.fullAddress}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="city" className="text-sm font-medium text-ink">
                Kota / Kabupaten
              </label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                placeholder="Contoh: Denpasar"
              />
              {errors.city && (
                <p className="text-xs text-red-600">{errors.city}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="postalCode"
                className="text-sm font-medium text-ink"
              >
                Kode Pos
              </label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="Contoh: 80114"
              />
              {errors.postalCode && (
                <p className="text-xs text-red-600">{errors.postalCode}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-2">
            <span className="text-sm font-medium text-ink">
              Metode Pembayaran
            </span>

            <div ref={paymentDropdownRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isPaymentOpen}
                aria-label="Pilih metode pembayaran"
                onClick={() => setIsPaymentOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors cursor-pointer ${
                  isPaymentOpen
                    ? "border-brand ring-1 ring-brand"
                    : "border-line-strong hover:bg-surface-muted"
                }`}
              >
                <span className="truncate">{activePaymentLabel}</span>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`shrink-0 text-ink-muted transition-transform duration-200 ${
                    isPaymentOpen ? "rotate-180 text-brand-ink" : ""
                  }`}
                />
              </button>

              {isPaymentOpen && (
                <ul
                  role="listbox"
                  aria-label="Pilihan metode pembayaran"
                  className="absolute left-0 z-10 mt-2 w-full overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lg"
                >
                  {PAYMENT_OPTIONS.map((option) => {
                    const isSelected = formData.paymentMethod === option.value;
                    return (
                      <li
                        key={option.value}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              paymentMethod: option.value,
                            }));
                            if (errors.paymentMethod) {
                              setErrors((prev) => ({
                                ...prev,
                                paymentMethod: undefined,
                              }));
                            }
                            setIsPaymentOpen(false);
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

            {errors.paymentMethod && (
              <p className="text-xs text-red-600">{errors.paymentMethod}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={() => handleCreateOrder("pending")}
              className="flex-1 rounded-xl border border-brand bg-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:bg-surface-muted cursor-pointer"
            >
              Simpan / Bayar Nanti
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover cursor-pointer"
            >
              Bayar Sekarang
            </button>
          </div>
        </form>

        <aside
          aria-label="Ringkasan pesanan"
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24"
        >
          <h2 className="text-lg font-semibold text-ink">Ringkasan Pesanan</h2>

          <ul className="flex flex-col gap-3 border-y border-line py-4 text-sm">
            {items.map((item) => (
              <li
                key={item.productId}
                className="flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-medium text-ink truncate">
                    {item.productName}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {item.productQuantity} × {formatCurrency(item.productPrice)}
                  </p>
                </div>
                <span className="shrink-0 font-medium text-ink">
                  {formatCurrency(item.productPrice * item.productQuantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-ink">
              Total ({totalItems} barang)
            </span>
            <span className="text-xl font-semibold text-ink">
              {formatCurrency(totalAmount)}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
