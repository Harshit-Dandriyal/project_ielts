import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export function PageContainer({ className, ...props }: ContainerProps) {
  return <div className={cn("page-container", className)} {...props} />;
}
