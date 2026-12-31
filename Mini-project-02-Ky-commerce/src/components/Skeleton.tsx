import type { HTMLAttributes, ReactElement, ReactNode } from "react";

type SkeletonVariant = "custom" | "rect" | "card" | "circle" | "pill";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
}

const VARIANT_CLASSES: Record<SkeletonVariant, string> = {
  custom: "",
  rect: "rounded-xl",
  card: "rounded-2xl",
  circle: "rounded-full",
  pill: "rounded-full",
};

export default function Skeleton({
  variant = "custom",
  className = "",
  ...props
}: SkeletonProps): ReactElement {
  const classes = [
    VARIANT_CLASSES[variant],
    "motion-safe:animate-pulse bg-line/70",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div aria-hidden="true" className={classes} {...props} />;
}

interface SkeletonRegionProps {
  label: string;
  className?: string;
  children: ReactNode;
}

export function SkeletonRegion({
  label,
  className = "",
  children,
}: SkeletonRegionProps): ReactElement {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={className}
    >
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
