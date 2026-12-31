import type { ReactElement } from "react";
import Skeleton from "../Skeleton";

export default function ProductCardSkeleton(): ReactElement {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4"
    >
      {/* Placeholder foto produk */}
      <Skeleton className="h-48 w-full rounded-xl" />

      {/* Placeholder judul dan deskripsi singkat */}
      <Skeleton className="h-5 w-3/4 rounded-md" />
      <Skeleton className="h-4 w-full rounded-md" />
      <Skeleton className="h-4 w-2/3 rounded-md" />

      {/* Placeholder harga dan status stok */}
      <div className="mt-2 flex items-center justify-between gap-2 pt-2">
        <Skeleton className="h-6 w-1/3 rounded-md" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  );
}
