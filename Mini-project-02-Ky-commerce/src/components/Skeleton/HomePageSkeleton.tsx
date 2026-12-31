import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function HomePageSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat katalog produk..."
      className="flex flex-col gap-6"
    >
      {/* Placeholder heading & subjudul katalog */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-56 rounded-lg" />
        <Skeleton className="h-4 w-80 max-w-full rounded-md" />
      </div>

      {/* Placeholder pill filter kategori */}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} variant="pill" className="h-9 w-24" />
        ))}
      </div>

      {/* Grid card katalog */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </SkeletonRegion>
  );
}
