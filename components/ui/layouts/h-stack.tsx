import type { ClassNameValue } from "tailwind-merge";
import { cn } from "@/utils/cn";

export function HStack({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: ClassNameValue;
}) {
  return <div className={cn("flex flex-row", className)}>{children}</div>;
}
