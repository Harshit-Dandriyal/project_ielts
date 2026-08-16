import { type ComponentPropsWithoutRef, type ElementType } from "react";
import { cn } from "@/lib/cn";

type TypographyProps<T extends ElementType> = {
  as?: T;
  className?: string;
} & ComponentPropsWithoutRef<T>;

export function Display<T extends ElementType = "h1">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "h1";
  return (
    <Component
      className={cn(
        "text-display font-bold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function PageHeading<T extends ElementType = "h1">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "h1";
  return (
    <Component
      className={cn(
        "text-page font-bold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle<T extends ElementType = "h2">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "h2";
  return (
    <Component
      className={cn(
        "text-section font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function SubsectionTitle<T extends ElementType = "h3">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "h3";
  return (
    <Component
      className={cn(
        "text-section-sm font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function BodyText<T extends ElementType = "p">({
  as,
  className,
  size = "default",
  ...props
}: TypographyProps<T> & { size?: "default" | "lg" }) {
  const Component = as ?? "p";
  return (
    <Component
      className={cn(
        size === "lg"
          ? "text-body-lg leading-relaxed text-muted"
          : "text-body leading-relaxed text-muted",
        className,
      )}
      {...props}
    />
  );
}

export function SmallText<T extends ElementType = "p">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "p";
  return (
    <Component
      className={cn("text-small leading-normal text-faint", className)}
      {...props}
    />
  );
}

export function Eyebrow<T extends ElementType = "p">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "p";
  return (
    <Component
      className={cn(
        "text-small font-semibold uppercase tracking-wider text-brand",
        className,
      )}
      {...props}
    />
  );
}

export function Caption<T extends ElementType = "span">({
  as,
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "span";
  return (
    <Component
      className={cn("text-caption font-medium text-faint", className)}
      {...props}
    />
  );
}
