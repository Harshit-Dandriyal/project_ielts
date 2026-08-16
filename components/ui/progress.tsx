import { cn } from "@/lib/cn";

type ProgressProps = {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md";
  variant?: "brand" | "success" | "warning" | "error";
  className?: string;
};

const trackSizes = {
  sm: "h-1.5",
  md: "h-2",
} as const;

const fillVariants = {
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
} as const;

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  size = "md",
  variant = "brand",
  className,
}: ProgressProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percentage = max > 0 ? (clamped / max) * 100 : 0;

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between gap-3 text-small">
          {label ? (
            <span className="font-medium text-foreground">{label}</span>
          ) : (
            <span />
          )}
          {showValue ? (
            <span className="font-semibold text-foreground">
              {clamped.toFixed(1)}
            </span>
          ) : null}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-label={label}
        className={cn(
          "overflow-hidden rounded-full bg-surface-subtle",
          trackSizes[size],
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-300 ease-out",
            fillVariants[variant],
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
