import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  spacing?: "default" | "none";
  surface?: "page" | "muted" | "subtle";
};

const surfaceStyles = {
  page: "bg-page",
  muted: "bg-surface-muted",
  subtle: "bg-surface-subtle",
} as const;

export function Section({
  className,
  spacing = "default",
  surface = "page",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        surfaceStyles[surface],
        spacing === "default" && "section-spacing",
        className,
      )}
      {...props}
    />
  );
}
