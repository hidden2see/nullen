import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-[calc(100%-3rem)] max-w-[80rem]", className)}>
      {children}
    </div>
  );
}
