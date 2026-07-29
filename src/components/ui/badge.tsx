import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink-border/70 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400",
        className
      )}
      {...props}
    />
  );
}
