import { cn } from "@/lib/cn";
import { BodyText, Eyebrow, SectionTitle } from "@/components/ui/typography";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={cn("max-w-2xl", alignment)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <SectionTitle className={cn(eyebrow && "mt-3")}>{title}</SectionTitle>
      {description ? (
        <BodyText size="lg" className="mt-4">
          {description}
        </BodyText>
      ) : null}
    </div>
  );
}
