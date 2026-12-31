import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";

export default function CheckoutSuccessSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat ringkasan pesanan..."
      className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-6"
    >
      {/* Header konfirmasi */}
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-6">
        <Skeleton variant="circle" className="h-16 w-16" />
        <Skeleton className="h-8 w-52 rounded-lg" />
        <Skeleton className="h-4 w-72 max-w-full rounded-md" />
        <Skeleton variant="pill" className="mt-1 h-7 w-36" />
      </div>

      {/* Ringkasan transaksi */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
          <Skeleton className="h-4 w-36 rounded-md" />
          <Skeleton className="h-4 w-24 rounded-md" />
        </div>

        <div className="flex flex-col gap-3">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="flex items-start justify-between gap-3">
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-2/3 rounded-md" />
                <Skeleton className="h-3.5 w-24 rounded-md" />
              </div>
              <Skeleton className="h-4 w-20 shrink-0 rounded-md" />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <Skeleton className="h-3.5 w-48 rounded-md" />
          <Skeleton className="h-3.5 w-64 max-w-full rounded-md" />
          <div className="flex items-center justify-between gap-2 pt-2">
            <Skeleton className="h-5 w-40 rounded-md" />
            <Skeleton className="h-7 w-32 rounded-md" />
          </div>
        </div>
      </div>

      {/* 2 tombol navigasi */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Skeleton variant="rect" className="h-11 flex-1" />
        <Skeleton variant="rect" className="h-11 flex-1" />
      </div>
    </SkeletonRegion>
  );
}
