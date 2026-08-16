import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "brand" | "neutral" | "success" | "warning" | "error";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: BadgeVariant;
};

const variantStyles: Record<BadgeVariant, string> = {
  brand: "bg-brand-subtle text-brand ring-1 ring-brand-muted",
  neutral: "bg-surface-subtle text-muted ring-1 ring-border",
  success: "bg-success-subtle text-success ring-1 ring-success/20",
  warning: "bg-warning-subtle text-warning ring-1 ring-warning/20",
  error: "bg-error-subtle text-error ring-1 ring-error/20",
};

export function Badge({
  variant = "brand",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-badge px-3 py-1 text-small font-medium",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
