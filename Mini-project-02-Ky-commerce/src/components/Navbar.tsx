// Mengimpor ikon User sebagai cadangan avatar ketika nama pengguna tidak tersedia
import { Moon, ShoppingBag, ShoppingCart, Sun, User } from "lucide-react";
import { type ReactElement } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function Navbar(): ReactElement {
  const { pathname } = useLocation();
  const isCatalog = pathname === "/" || pathname.startsWith("/product/");
  // Mengambil data user bersama isLogin agar tombol profil dapat menampilkan nama atau inisial pengguna
  const { isLogin, user } = useAuth();

  // Operator optional chaining mencegah error saat user bernilai null atau properti name belum ada
  // Perintah trim menghapus spasi berlebih pada awal dan akhir teks nama
  const userName = user?.name?.trim();
  // Operator logika or memakai teks Profil sebagai cadangan apabila userName kosong atau tidak tersedia
  const displayName = userName || "Profil";
  // Mengambil huruf pertama dari nama lalu mengubahnya ke huruf kapital untuk isi lingkaran avatar
  const userInitial = userName ? userName.charAt(0).toUpperCase() : "";

  const navLinkClass = (isActive: boolean) =>
    `rounded-xl py-2 px-4 text-sm transition-colors ${
      isActive
        ? "bg-brand-soft font-semibold text-brand-ink"
        : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
    }`;

  // Menentukan gaya tombol profil secara dinamis agar berubah warna ketika rute profil sedang aktif
  const profileLinkClass = (isActive: boolean) =>
    `flex items-center gap-2 rounded-xl border py-2 px-2 sm:px-3 text-sm font-medium transition-colors ${
      isActive
        ? "border-brand bg-brand-soft text-brand-ink"
        : "border-line-strong bg-surface text-ink hover:bg-surface-muted"
    }`;

  return (
    <header className="sticky top-0 z-20 pt-4 px-4 sm:px-6">
      <nav
        aria-label="Navigasi Utama"
        className="max-w-6xl mx-auto flex items-center justify-between gap-4 p-4 bg-surface/80 backdrop-blur-md rounded-xl border border-line transition-colors"
      >
        <Link to="/" className="flex gap-3 items-center group sm:min-w-50">
          <div className="p-2 rounded-md bg-brand text-on-brand group-hover:bg-brand-hover transition-colors">
            <ShoppingBag size={20} />
          </div>
          <span className="font-space-grotesk font-semibold text-xl text-ink">
            Ky commerce
          </span>
        </Link>

        <ul className="hidden md:flex gap-2 items-center">
          <li>
            <NavLink to="/" end className={() => navLinkClass(isCatalog)}>
              Katalog
            </NavLink>
          </li>

          {isLogin && (
            <>
              <li>
                <NavLink
                  to="/orders"
                  className={({ isActive }) => navLinkClass(isActive)}
                >
                  Pesanan
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/profile"
                  className={({ isActive }) => navLinkClass(isActive)}
                >
                  Profil
                </NavLink>
              </li>
            </>
          )}
        </ul>

        <div className="flex gap-3 justify-end items-center sm:min-w-50">
          <button
            type="button"
            aria-label="Ubah tema gelap atau terang"
            className="p-2 rounded-xl border border-line-strong bg-surface text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <Moon size={20} className="block dark:hidden" />
            <Sun size={20} className="hidden dark:block" />
          </button>

          {isLogin && (
            <Link
              to="/cart"
              aria-label="Redirect to cart page"
              className="relative p-2 rounded-xl border border-line-strong bg-surface text-ink hover:bg-surface-muted transition-colors"
            >
              <ShoppingCart size={20} />
            </Link>
          )}

          {isLogin ? (
            // Operator ternary memilih satu dari dua elemen agar area kanan selalu terisi tombol profil atau Sign In
            <NavLink
              to="/profile"
              // Menjelaskan tujuan tombol bagi pembaca layar saat teks nama disembunyikan pada layar kecil
              aria-label="Buka halaman profil"
              className={({ isActive }) => profileLinkClass(isActive)}
            >
              <span
                // Kelas shrink mencegah lingkaran avatar menyempit saat nama pengguna panjang
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-on-brand"
              >
                {userInitial ? (
                  // Menampilkan huruf inisial bila ada atau ikon User sebagai cadangan
                  userInitial
                ) : (
                  <User size={14} />
                )}
              </span>
              <span
                // Kelas inline block dibutuhkan agar batas lebar maksimal dan truncate bekerja memotong teks panjang
                className="hidden sm:inline-block max-w-28 truncate leading-5"
              >
                {displayName}
              </span>
            </NavLink>
          ) : (
            <Link
              to="/login"
              className="bg-brand hover:bg-brand-hover rounded-xl py-2 px-4 text-sm text-on-brand font-semibold transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
