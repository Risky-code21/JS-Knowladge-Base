import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";

export default function OrderDetailSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat detail pesanan..."
      className="mx-auto flex w-full max-w-3xl flex-col gap-6"
    >
      {/* Link kembali */}
      <Skeleton className="h-5 w-48 rounded-md" />

      {/* Banner status utama */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Skeleton variant="circle" className="h-12 w-12 shrink-0" />
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-6 w-44 rounded-md" />
            <Skeleton className="h-4 w-64 max-w-full rounded-md" />
          </div>
        </div>
        <Skeleton variant="pill" className="h-6 w-20" />
      </div>

      {/* Grid 2 kolom transaksi & pengiriman */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5"
          >
            <Skeleton className="h-5 w-40 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
            <Skeleton className="h-4 w-2/3 rounded-md" />
          </div>
        ))}
      </div>

      {/* Kartu rincian produk */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
        <Skeleton className="h-5 w-48 rounded-md" />

        <div className="flex flex-col gap-3">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-line p-3"
            >
              <Skeleton variant="rect" className="h-16 w-16 shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <Skeleton className="h-3 w-20 rounded-md" />
                <Skeleton className="h-4 w-3/4 rounded-md" />
                <Skeleton className="h-3.5 w-28 rounded-md" />
              </div>
              <Skeleton className="h-4 w-20 shrink-0 rounded-md" />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-3 w-24 rounded-md" />
            <Skeleton className="h-7 w-36 rounded-md" />
          </div>
          <Skeleton variant="rect" className="h-10 w-36" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
