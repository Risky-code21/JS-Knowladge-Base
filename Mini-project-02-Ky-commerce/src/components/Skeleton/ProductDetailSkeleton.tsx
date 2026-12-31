import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function ProductDetailSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat detail produk..."
      className="flex flex-col gap-6"
    >
      {/* Galeri foto utama (tinggi sama dengan halaman asli: h-80 sm:h-96) */}
      <Skeleton
        variant="card"
        className="h-80 w-full border border-line sm:h-96"
      />

      {/* Baris thumbnail */}
      <div className="flex items-center gap-3 overflow-x-auto pb-1">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rect"
            className="h-24 w-24 shrink-0 border border-line"
          />
        ))}
      </div>

      {/* Kategori, judul, dan deskripsi */}
      <div className="mt-2 flex flex-col gap-2.5">
        <Skeleton variant="pill" className="h-7 w-28" />
        <Skeleton className="h-9 w-2/3 rounded-lg" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-5/6 rounded-md" />
      </div>

      {/* Spesifikasi teknis */}
      <div className="grid grid-cols-1 gap-3 border-y border-line py-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <Skeleton className="h-3.5 w-24 rounded-md" />
            <Skeleton className="h-4 w-40 rounded-md" />
          </div>
        ))}
      </div>

      {/* Kartu harga */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-4">
        <Skeleton className="h-4 w-36 rounded-md" />
        <Skeleton className="h-10 w-48 rounded-lg" />
        <Skeleton className="h-4 w-32 rounded-md" />
      </div>

      {/* Stepper jumlah & tombol aksi */}
      <div className="flex flex-col gap-4">
        <Skeleton variant="rect" className="h-11 w-36" />
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Skeleton variant="rect" className="h-14 w-full" />
          <Skeleton variant="rect" className="h-14 w-full" />
        </div>
      </div>

      {/* Rekomendasi produk lainnya */}
      <div className="mt-6 flex flex-col gap-4">
        <Skeleton className="h-7 w-44 rounded-lg" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </SkeletonRegion>
  );
}
