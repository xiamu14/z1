import type { CSSProperties } from "react";
import type { ClassNameValue } from "tailwind-merge";
import { cn } from "@/utils/cn";

export function VStack({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: ClassNameValue;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("flex flex-col", className)} style={style}>
      {children}
    </div>
  );
}
