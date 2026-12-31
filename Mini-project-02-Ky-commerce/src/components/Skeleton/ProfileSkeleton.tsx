import type { ReactElement } from "react";
import Skeleton, { SkeletonRegion } from "../Skeleton";

export default function ProfilePageSkeleton(): ReactElement {
  return (
    <SkeletonRegion
      label="Memuat profil pengguna..."
      className="mx-auto flex w-full max-w-2xl flex-col gap-6"
    >
      {/* Header halaman */}
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-9 w-36 rounded-lg" />
        <Skeleton className="h-4 w-72 max-w-full rounded-md" />
      </div>

      {/* Kartu identitas & tombol edit */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center gap-4">
          <Skeleton variant="circle" className="h-14 w-14 shrink-0" />
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-5 w-36 rounded-md" />
            <Skeleton className="h-4 w-48 rounded-md" />
          </div>
        </div>
        <Skeleton variant="rect" className="h-9 w-28" />
      </div>

      {/* 4 baris informasi akun */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
        <Skeleton className="h-5 w-32 rounded-md" />
        <div className="flex flex-col gap-4 border-t border-line pt-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-start gap-3">
              <Skeleton className="h-5 w-5 shrink-0 rounded-md" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3 w-24 rounded-md" />
                <Skeleton className="h-4 w-52 max-w-full rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pintasan pesanan & tombol keluar / reset */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
        <Skeleton variant="rect" className="h-12 w-full" />
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Skeleton variant="rect" className="h-10 flex-1" />
          <Skeleton variant="rect" className="h-10 flex-1" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
