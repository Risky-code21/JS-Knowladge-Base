import { Moon, ShoppingBag, ShoppingCart, Sun } from "lucide-react";
import { type ReactElement } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function Navbar(): ReactElement {
  const { pathname } = useLocation();
  const isCatalog = pathname === "/" || pathname.startsWith("/product/");
  const { isLogin } = useAuth();
  console.log(isLogin);

  const navLinkClass = (isActive: boolean) =>
    `rounded-xl py-2 px-4 text-sm transition-colors ${
      isActive
        ? "bg-brand-soft font-semibold text-brand-ink"
        : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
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

          {!isLogin && (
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
