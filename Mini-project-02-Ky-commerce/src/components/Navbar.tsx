// Mengimpor ikon Menu, X, dan User untuk navigasi mobile serta cadangan avatar profil
import {
  Menu,
  Moon,
  ShoppingBag,
  ShoppingCart,
  Sun,
  User,
  X,
} from "lucide-react";
import { useState, type ReactElement } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar(): ReactElement {
  const { pathname } = useLocation();
  const isCatalog = pathname === "/" || pathname.startsWith("/product/");
  // Mengambil data user bersama isLogin agar tombol profil dapat menampilkan nama atau inisial pengguna
  const { isLogin, user } = useAuth();

  const { isDark, toggleTheme } = useTheme();

  // Mengambil array items dari CartContext untuk menghitung jumlah badge keranjang secara langsung
  const { items } = useCart();
  // State lokal untuk membuka atau menutup menu navigasi pada layar ponsel
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Menghitung total kuantitas seluruh item di keranjang saat render tanpa state atau effect tambahan
  const totalItems = items.reduce((sum, item) => sum + item.productQuantity, 0);
  // Membatasi teks badge agar tidak melebar melewati batas ikon keranjang
  const badgeLabel = totalItems > 99 ? "99+" : String(totalItems);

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
    `flex items-center gap-2 rounded-xl border py-2 px-2 sm:px-3 text-sm font-medium transition-colors shrink-0 ${
      isActive
        ? "border-brand bg-brand-soft text-brand-ink"
        : "border-line-strong bg-surface text-ink hover:bg-surface-muted"
    }`;

  // Menutup menu mobile setiap kali pengguna memilih tautan navigasi
  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 pt-3 sm:pt-4 px-3 sm:px-6">
      <nav
        aria-label="Navigasi Utama"
        className="max-w-6xl mx-auto rounded-xl border border-line bg-surface/80 backdrop-blur-md transition-colors"
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4 p-3 sm:p-4">
          <Link
            to="/"
            onClick={handleCloseMobileMenu}
            className="flex gap-2.5 sm:gap-3 items-center group shrink-0"
          >
            <div className="p-2 rounded-md bg-brand text-on-brand group-hover:bg-brand-hover transition-colors">
              <ShoppingBag size={20} />
            </div>
            <span className="font-space-grotesk font-semibold text-lg sm:text-xl text-ink">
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

          <div className="flex gap-2 sm:gap-3 justify-end items-center shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={isDark}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
            >
              {isDark ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            {isLogin && (
              <Link
                to="/cart"
                onClick={handleCloseMobileMenu}
                aria-label={`Buka keranjang belanja, ${totalItems} item`}
                className="relative p-2 rounded-xl border border-line-strong bg-surface text-ink hover:bg-surface-muted transition-colors shrink-0"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span
                    // Memposisikan badge di sudut kanan atas ikon dan mencegah penyusutan teks angka
                    className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-semibold leading-none text-on-brand shrink-0"
                  >
                    {badgeLabel}
                  </span>
                )}
              </Link>
            )}

            {isLogin ? (
              // Operator ternary memilih satu dari dua elemen agar area kanan selalu terisi tombol profil atau Sign In
              <NavLink
                to="/profile"
                onClick={handleCloseMobileMenu}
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
                onClick={handleCloseMobileMenu}
                className="bg-brand hover:bg-brand-hover rounded-xl py-2 px-3 sm:px-4 text-sm text-on-brand font-semibold transition-colors shrink-0"
              >
                Sign In
              </Link>
            )}

            <button
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl border border-line-strong bg-surface text-ink hover:bg-surface-muted transition-colors cursor-pointer shrink-0"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden border-t border-line px-3 pb-3 pt-2"
          >
            <ul className="flex flex-col gap-1">
              <li>
                <NavLink
                  to="/"
                  end
                  onClick={handleCloseMobileMenu}
                  className={({ isActive }) =>
                    `block ${navLinkClass(isActive || isCatalog)}`
                  }
                >
                  Katalog
                </NavLink>
              </li>

              {isLogin && (
                <>
                  <li>
                    <NavLink
                      to="/orders"
                      onClick={handleCloseMobileMenu}
                      className={({ isActive }) =>
                        `block ${navLinkClass(isActive)}`
                      }
                    >
                      Pesanan
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/profile"
                      onClick={handleCloseMobileMenu}
                      className={({ isActive }) =>
                        `block ${navLinkClass(isActive)}`
                      }
                    >
                      Profil
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
