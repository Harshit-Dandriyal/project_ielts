import { type ComponentPropsWithoutRef, useId } from "react";
import { cn } from "@/lib/cn";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function Input({
  label,
  hint,
  error,
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-2 block text-small font-medium text-foreground"
        >
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [hintId, errorId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "h-11 w-full rounded-input border border-border bg-surface px-4 text-body text-foreground shadow-card transition-colors placeholder:text-faint",
          "hover:border-muted/40",
          "focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20",
          "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-faint",
          error &&
            "border-error focus-visible:border-error focus-visible:ring-error/20",
          className,
        )}
        {...props}
      />

      {hint && !error ? (
        <p id={hintId} className="mt-2 text-small text-faint">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} className="mt-2 text-small text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
