import React, { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router";
import { authSchema, type AuthFormValues } from "../schemas/userSchema";

export default function LoginPage() {
  // Pastikan hook selalu di deklarasikan terlebih dahulu!
  // menggunakan useAuth dari context
  const { login } = useAuth();

  // Manajemen state URL
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as {
    from?: { pathname: string; search?: string };
  } | null;
  const from = state?.from
    ? `${state.from.pathname}${state.from.search ?? ""}`
    : "/";

  // Menangkap input dari event form
  const [formData, setFormData] = useState<AuthFormValues>({
    email: "",
    password: "",
  });

  // Membuat state untuk menangani error yang dikembalikan dari validation zod
  const [errors, setErrors] = useState<
    Partial<Record<keyof AuthFormValues, string>>
  >({});

  // Melakukan set nilai pada state form data setiap perubahan nilai input terjadi
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as keyof AuthFormValues;

    // Melakukan perulangan for in, untuk memastikan bahwa name input yang masuk, sesuai dengan properti yang sudah di set
    if (!(field in formData)) return;

    // Set state form data dengan value dari input yang masuk
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      // Penanganan lebih lanjut ketika field benar-benar tidak ditemukan
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Function yang akan dijalankan ketika pengguna menekan tombol submit didalam form
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Memastikan form data memiliki syarat type value yang cocok dengan authschema yang sudah dibuat sebelumnya
    const result = authSchema.safeParse(formData);

    // Jika type value tidak cocok, maka error akan dibuat dan di proses di tahap render selanjutnya
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }

    setErrors({});
    login(result.data);

    // Pendekatan imperatif: kembalikan user ke halaman asal sebelum redirect ke /login
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col justify-center gap-4 max-w-xl w-full mx-auto px-4 sm:px-8 py-6">
        {/* Header */}
        <header>
          <h1>Masuk</h1>
          <p>Masuk untuk melihat riwayat pesanan dan mengelola profilmu.</p>
        </header>

        {/* Form element */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="contoh@email.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-1 ${
                errors.email
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-line-strong focus:border-brand focus:ring-brand"
              }`}
            />

            {/* Error yang hanya muncul ketika state error dengan attribut email tersedia */}
            {errors.email && (
              <p id="email-error" role="alert" className="text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimal 8 karakter"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-1 ${
                errors.password
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-line-strong focus:border-brand focus:ring-brand"
              }`}
            />
            {/* Error yang hanya muncul ketika state error dengan attribut password tersedia */}
            {errors.password && (
              <p
                id="password-error"
                role="alert"
                className="text-xs text-red-600"
              >
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover cursor-pointer"
          >
            Masuk
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
