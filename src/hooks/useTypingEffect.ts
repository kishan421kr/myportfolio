"use client";

import { useEffect, useState } from "react";

export function useTypingEffect(
  lines: string[],
  typeSpeed = 45,
  pauseBetween = 900
) {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= lines.length) {
      setDone(true);
      return;
    }

    const fullLine = lines[lineIndex];
    let charIndex = 0;

    const interval = setInterval(() => {
      charIndex += 1;
      setCurrentLine(fullLine.slice(0, charIndex));

      if (charIndex >= fullLine.length) {
        clearInterval(interval);
        setTimeout(() => {
          setDisplayed((prev) => [...prev, fullLine]);
          setCurrentLine("");
          setLineIndex((prev) => prev + 1);
        }, pauseBetween);
      }
    }, typeSpeed);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIndex]);

  return { displayed, currentLine, done };
}
