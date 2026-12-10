import type { ReactElement } from "react";

export default function Footer(): ReactElement {
  return (
    <footer className="w-full max-w-6xl mx-auto mt-12 px-4 sm:px-8 pb-8">
      <div className="border-t border-line pt-6 text-center">
        <p className="text-sm">
          © 2026 Ky Commerce · Proyek latihan React. Semua transaksi hanya
          simulasi semata.
        </p>
      </div>
    </footer>
  );
}
