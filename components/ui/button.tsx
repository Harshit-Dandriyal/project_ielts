import Link from "next/link";
import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-brand hover:bg-brand-hover active:bg-brand-active focus-visible:ring-brand/30",
  secondary:
    "bg-surface text-foreground ring-1 ring-border hover:bg-surface-muted active:bg-surface-subtle focus-visible:ring-border",
  outline:
    "border border-brand-muted bg-brand-subtle/50 text-brand hover:bg-brand-subtle active:bg-brand-muted/50 focus-visible:ring-brand/30",
  ghost:
    "text-muted hover:bg-surface-subtle hover:text-foreground active:bg-surface-muted focus-visible:ring-border",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-small font-medium",
  md: "h-11 px-5 text-small font-medium",
  lg: "h-12 px-6 text-body font-medium",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = BaseProps &
  ComponentPropsWithoutRef<typeof Link> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const baseStyles =
  "inline-flex items-center justify-center rounded-button transition-colors focus-ring focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const styles = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    return <Link href={href} className={styles} {...linkProps} />;
  }

  const { type = "button", ...buttonProps } = props as ButtonAsButton;
  return <button type={type} className={styles} {...buttonProps} />;
}
