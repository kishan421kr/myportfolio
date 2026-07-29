"use client";

import { useTypingEffect } from "@/hooks/useTypingEffect";

export function TypingText({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const { displayed, currentLine } = useTypingEffect(lines, 40, 700);

  return (
    <div className={className}>
      {displayed.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
      <div>
        {currentLine}
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-signal-bright align-middle" />
      </div>
    </div>
  );
}
