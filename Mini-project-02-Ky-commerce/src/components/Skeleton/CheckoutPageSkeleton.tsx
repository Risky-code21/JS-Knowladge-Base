import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";

export default function CheckoutPageSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat halaman checkout..."
      className="flex flex-col gap-6"
    >
      {/* Header halaman */}
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-9 w-40 rounded-lg" />
        <Skeleton className="h-4 w-72 max-w-full rounded-md" />
      </div>

      {/* Layout utama: form di kiri, ringkasan pesanan di kanan */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        {/* Kolom kiri: Form pengiriman & metode pembayaran */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Kartu informasi pengiriman */}
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
            <Skeleton className="h-6 w-48 rounded-md" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3.5 w-28 rounded-md" />
                <Skeleton variant="rect" className="h-11 w-full" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3.5 w-28 rounded-md" />
                <Skeleton variant="rect" className="h-11 w-full" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-3.5 w-32 rounded-md" />
              <Skeleton variant="rect" className="h-24 w-full" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3.5 w-20 rounded-md" />
                <Skeleton variant="rect" className="h-11 w-full" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3.5 w-24 rounded-md" />
                <Skeleton variant="rect" className="h-11 w-full" />
              </div>
            </div>
          </div>

          {/* Kartu metode pembayaran */}
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
            <Skeleton className="h-6 w-44 rounded-md" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} variant="rect" className="h-14 w-full" />
              ))}
            </div>
          </div>
        </div>

        {/* Kolom kanan: Ringkasan pesanan */}
        <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24">
          <Skeleton className="h-6 w-44 rounded-md" />

          <div className="flex flex-col gap-3 border-b border-line pb-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="flex items-start gap-3">
                <Skeleton variant="rect" className="h-12 w-12 shrink-0" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <Skeleton className="h-4 w-full rounded-md" />
                  <Skeleton className="h-3.5 w-20 rounded-md" />
                </div>
                <Skeleton className="h-4 w-16 shrink-0 rounded-md" />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 border-b border-line pb-4">
            <div className="flex justify-between gap-2">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-4 w-20 rounded-md" />
            </div>
            <div className="flex justify-between gap-2">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-5 w-28 rounded-md" />
            <Skeleton className="h-6 w-28 rounded-md" />
          </div>

          <Skeleton variant="rect" className="h-12 w-full" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
