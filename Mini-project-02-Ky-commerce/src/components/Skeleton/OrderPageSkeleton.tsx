import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";

export default function OrdersPageSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat riwayat pesanan..."
      className="flex flex-col gap-6"
    >
      {/* Header halaman */}
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-9 w-48 rounded-lg" />
        <Skeleton className="h-4 w-32 rounded-md" />
      </div>

      {/* 3 tab filter status */}
      <div className="flex flex-wrap gap-2 border-b border-line pb-3">
        <Skeleton variant="pill" className="h-9 w-24" />
        <Skeleton variant="pill" className="h-9 w-28" />
        <Skeleton variant="pill" className="h-9 w-28" />
      </div>

      {/* Daftar kartu pesanan */}
      <div className="flex flex-col gap-5">
        {Array.from({ length: 2 }).map((_, cardIndex) => (
          <div
            key={cardIndex}
            className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-36 rounded-md" />
                <Skeleton className="h-3.5 w-52 rounded-md" />
              </div>
              <Skeleton variant="pill" className="h-6 w-20" />
            </div>

            <div className="flex flex-col gap-3">
              {Array.from({ length: 2 }).map((_, itemIndex) => (
                <div key={itemIndex} className="flex items-center gap-3">
                  <Skeleton variant="rect" className="h-14 w-14 shrink-0" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <Skeleton className="h-4 w-2/3 rounded-md" />
                    <Skeleton className="h-3.5 w-28 rounded-md" />
                  </div>
                  <Skeleton className="h-4 w-20 shrink-0 rounded-md" />
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3.5 w-44 rounded-md" />
                <Skeleton className="h-3.5 w-64 max-w-full rounded-md" />
              </div>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <Skeleton className="h-3 w-28 rounded-md" />
                <Skeleton className="h-6 w-32 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}
