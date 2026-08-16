/**
 * IELTS Master design token reference.
 *
 * Tokens are defined in `app/globals.css` and exposed as Tailwind utilities.
 * Import this file when you need programmatic access to class names or token names.
 */

/** Semantic color utilities — prefix with `bg-`, `text-`, `border-`, or `ring-`. */
export const color = {
  brand: "brand",
  brandHover: "brand-hover",
  brandActive: "brand-active",
  brandSubtle: "brand-subtle",
  brandMuted: "brand-muted",
  page: "page",
  surface: "surface",
  surfaceMuted: "surface-muted",
  surfaceSubtle: "surface-subtle",
  foreground: "foreground",
  muted: "muted",
  faint: "faint",
  border: "border",
  borderSubtle: "border-subtle",
  success: "success",
  successSubtle: "success-subtle",
  warning: "warning",
  warningSubtle: "warning-subtle",
  error: "error",
  errorSubtle: "error-subtle",
} as const;

/** Typography scale utilities — use as `text-display`, `text-body`, etc. */
export const typography = {
  display: "text-display",
  page: "text-page",
  section: "text-section",
  sectionSm: "text-section-sm",
  bodyLg: "text-body-lg",
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
} as const;

/** Font weight utilities. */
export const fontWeight = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
} as const;

/** Layout utilities defined in globals.css. */
export const layout = {
  pageContainer: "page-container",
  sectionSpacing: "section-spacing",
  cardPadding: "card-padding",
  cardPaddingLg: "card-padding-lg",
} as const;

/** Border radius utilities — use as `rounded-card`, `rounded-input`, etc. */
export const radius = {
  button: "rounded-button",
  card: "rounded-card",
  input: "rounded-input",
  badge: "rounded-badge",
  icon: "rounded-icon",
} as const;

/** Shadow utilities. */
export const shadow = {
  card: "shadow-card",
  cardHover: "shadow-card-hover",
  brand: "shadow-brand",
  elevated: "shadow-elevated",
} as const;
