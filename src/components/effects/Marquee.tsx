import { type ReactNode } from "react";

export function Marquee({ items }: { items: ReactNode[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative flex overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex min-w-full shrink-0 animate-marquee items-center gap-10 pr-10">
        {doubled.map((item, i) => (
          <div key={i} className="flex shrink-0 items-center gap-2 font-mono text-sm text-slate-400">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
