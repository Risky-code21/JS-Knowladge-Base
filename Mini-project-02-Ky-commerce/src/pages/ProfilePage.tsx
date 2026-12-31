import {
  LogOut,
  Mail,
  MapPin,
  Package,
  Pencil,
  Phone,
  RotateCcw,
  User as UserIcon,
  X,
} from "lucide-react";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactElement,
} from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { profileSchema, type ProfileFormValues } from "../schemas/userSchema";
import { orderService } from "../services/orderService";
import { delay } from "../utils/delay";
import ProfilePageSkeleton from "../components/Skeleton/ProfileSkeleton";

type FormErrors = Partial<Record<keyof ProfileFormValues, string>>;

type FeedbackState = {
  type: "success" | "error";
  text: string;
} | null;

export default function ProfilePage(): ReactElement | null {
  const navigate = useNavigate();
  const { user, updateProfile, logOut } = useAuth();
  const { handleClear } = useCart();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<ProfileFormValues>({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    address: user?.address ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedbackMessage, setFeedbackMessage] = useState<FeedbackState>(null);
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

  // Bersihkan notifikasi otomatis setelah 3 detik
  useEffect(() => {
    if (!feedbackMessage) return;
    const timer = window.setTimeout(() => setFeedbackMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [feedbackMessage]);

  if (isLoading) return <ProfilePageSkeleton />;

  // Guard di bawah seluruh Hooks agar aturan Hooks React tetap aman
  if (!user) return null;

  const avatarInitial = (user.name || user.email).charAt(0).toUpperCase();

  const handleStartEdit = () => {
    setFormData({
      name: user.name,
      phone: user.phone,
      address: user.address,
    });
    setErrors({});
    setFeedbackMessage(null);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setErrors({});
    setIsEditing(false);
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const field = name as keyof ProfileFormValues;

    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSaveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = profileSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        phone: fieldErrors.phone?.[0],
        address: fieldErrors.address?.[0],
      });
      return;
    }

    const isUpdated = updateProfile(result.data);
    if (!isUpdated) {
      setFeedbackMessage({
        type: "error",
        text: "Gagal memperbarui profil. Silakan login ulang.",
      });
      return;
    }

    setErrors({});
    setIsEditing(false);
    setFeedbackMessage({
      type: "success",
      text: "Profil berhasil diperbarui.",
    });
  };

  // Logout standar: hapus sesi aktif & keranjang, riwayat pesanan tetap aman
  const handleLogout = () => {
    handleClear();
    logOut();
    navigate("/login", { replace: true });
  };

  // Reset demo: bersihkan seluruh key Ky commerce secara eksplisit tanpa localStorage.clear()
  const handleResetDemoData = () => {
    orderService.clearOrders();
    handleClear();
    logOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1>Profil Saya</h1>
        <p className="text-sm text-ink-secondary">
          Kelola informasi akun dan alamat pengiriman utamamu.
        </p>
      </header>

      {/* Blok 1: Identitas akun & tombol masuk ke mode edit */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xl font-semibold text-brand-ink">
            {avatarInitial}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-ink">
              {user.name || "Pengguna"}
            </h2>
            <p className="truncate text-sm text-ink-muted">{user.email}</p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={handleStartEdit}
            className="inline-flex items-center gap-2 rounded-xl border border-brand bg-surface px-4 py-2 text-sm font-semibold text-brand-ink transition-colors hover:bg-surface-muted cursor-pointer"
          >
            <Pencil size={16} aria-hidden="true" />
            <span>Edit Profil</span>
          </button>
        )}
      </section>

      {/* Blok 2: Banner feedback setelah simpan profil */}
      {feedbackMessage && (
        <p
          role={feedbackMessage.type === "error" ? "alert" : "status"}
          className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
            feedbackMessage.type === "error"
              ? "border-red-300 bg-red-50 text-red-700"
              : "border-brand bg-brand-soft text-brand-ink"
          }`}
        >
          {feedbackMessage.text}
        </p>
      )}

      {/* Blok 3: Informasi profil (mode lihat vs mode edit form) */}
      <section className="rounded-2xl border border-line bg-surface p-5">
        {isEditing ? (
          <form
            onSubmit={handleSaveProfile}
            noValidate
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
              <h2 className="text-base font-semibold text-ink">
                Edit Informasi Profil
              </h2>
              <button
                type="button"
                onClick={handleCancelEdit}
                aria-label="Batal mengedit profil"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
              >
                <X size={16} aria-hidden="true" />
                <span>Batal</span>
              </button>
            </div>

            {/* Email ditampilkan read-only karena dikelola lewat authSchema */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="profile-email"
                className="text-sm font-medium text-ink"
              >
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={user.email}
                disabled
                className="rounded-xl border border-line bg-surface-muted px-3.5 py-2.5 text-sm text-ink-muted cursor-not-allowed"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="profile-name"
                className="text-sm font-medium text-ink"
              >
                Nama Lengkap
              </label>
              <input
                id="profile-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Contoh: Putu Risky"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "profile-name-error" : undefined
                }
                className={`rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-1 ${
                  errors.name
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-line-strong focus:border-brand focus:ring-brand"
                }`}
              />
              {errors.name && (
                <p
                  id="profile-name-error"
                  role="alert"
                  className="text-xs text-red-600"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="profile-phone"
                className="text-sm font-medium text-ink"
              >
                Nomor Telepon
              </label>
              <input
                id="profile-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Contoh: 081234567890"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "profile-phone-error" : undefined
                }
                className={`rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-1 ${
                  errors.phone
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-line-strong focus:border-brand focus:ring-brand"
                }`}
              />
              {errors.phone && (
                <p
                  id="profile-phone-error"
                  role="alert"
                  className="text-xs text-red-600"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="profile-address"
                className="text-sm font-medium text-ink"
              >
                Alamat Lengkap
              </label>
              <textarea
                id="profile-address"
                name="address"
                rows={3}
                value={formData.address}
                onChange={handleChange}
                placeholder="Nama jalan, nomor rumah, RT/RW, kota..."
                aria-invalid={Boolean(errors.address)}
                aria-describedby={
                  errors.address ? "profile-address-error" : undefined
                }
                className={`rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-1 ${
                  errors.address
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-line-strong focus:border-brand focus:ring-brand"
                }`}
              />
              {errors.address && (
                <p
                  id="profile-address-error"
                  role="alert"
                  className="text-xs text-red-600"
                >
                  {errors.address}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={handleCancelEdit}
                className="flex-1 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <h2 className="border-b border-line pb-3 text-base font-semibold text-ink">
              Informasi Akun
            </h2>

            <dl className="flex flex-col gap-4 text-sm">
              <div className="flex items-start gap-3">
                <UserIcon
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ink-muted"
                />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-ink-muted">Nama Lengkap</dt>
                  <dd className="font-medium text-ink">
                    {user.name || "Belum diisi"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ink-muted"
                />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-ink-muted">Email</dt>
                  <dd className="font-medium text-ink">{user.email}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ink-muted"
                />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-ink-muted">Nomor Telepon</dt>
                  <dd
                    className={`font-medium ${
                      user.phone ? "text-ink" : "text-ink-muted"
                    }`}
                  >
                    {user.phone || "Belum diisi"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ink-muted"
                />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-ink-muted">Alamat Pengiriman</dt>
                  <dd
                    className={`font-medium ${
                      user.address ? "text-ink" : "text-ink-muted"
                    }`}
                  >
                    {user.address || "Belum diisi"}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        )}
      </section>

      {/* Blok 4: Pintasan pesanan dan aksi keluar / reset data */}
      <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
        <Link
          to="/orders"
          className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
        >
          <span className="inline-flex items-center gap-3">
            <Package size={18} aria-hidden="true" className="text-brand-ink" />
            <span>Riwayat Pesanan</span>
          </span>
          <span className="text-xs text-ink-muted">Lihat semua</span>
        </Link>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 cursor-pointer"
          >
            <LogOut size={16} aria-hidden="true" />
            <span>Keluar Akun</span>
          </button>

          <button
            type="button"
            onClick={handleResetDemoData}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reset Data Demo</span>
          </button>
        </div>
      </section>
    </div>
  );
}
