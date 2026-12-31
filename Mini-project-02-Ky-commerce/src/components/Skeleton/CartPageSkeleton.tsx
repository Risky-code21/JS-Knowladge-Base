import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";

export default function CartPageSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat keranjang belanja..."
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-9 w-52 rounded-lg" />
        <Skeleton className="h-4 w-36 rounded-md" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Daftar item keranjang */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center"
            >
              <Skeleton variant="rect" className="h-20 w-20 shrink-0" />

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <Skeleton className="h-3.5 w-20 rounded-md" />
                <Skeleton className="h-5 w-2/3 rounded-md" />
                <Skeleton className="h-4 w-28 rounded-md" />
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <Skeleton variant="rect" className="h-9 w-28" />
                <Skeleton className="h-5 w-24 rounded-md" />
              </div>
            </div>
          ))}
        </div>

        {/* Kartu ringkasan belanja */}
        <div className="flex h-fit flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
          <Skeleton className="h-6 w-40 rounded-md" />
          <div className="flex flex-col gap-2.5 border-y border-line py-4">
            <div className="flex justify-between gap-2">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-4 w-20 rounded-md" />
            </div>
            <div className="flex justify-between gap-2">
              <Skeleton className="h-5 w-28 rounded-md" />
              <Skeleton className="h-5 w-28 rounded-md" />
            </div>
          </div>
          <Skeleton variant="rect" className="h-12 w-full" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
