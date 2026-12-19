import { CSSProperties, useEffect, useRef, useState } from "react";

type LegoTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  trigger?: "load" | "view";
};

export default function LegoText({ text, as = "span", className = "", trigger = "view" }: LegoTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(trigger === "load");
  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (trigger !== "view" || reduceMotion) {
      setActive(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger, reduceMotion]);

  const Tag = as;
  const tokens = text.split(/(\s+)/);
  let letterIndex = 0;

  return (
    <Tag
      ref={ref as never}
      className={`lego-text ${active ? "is-in" : ""} ${className}`.trim()}
      aria-label={text}
    >
      {tokens.map((token, tokenIndex) => {
        if (/^\s+$/.test(token)) {
          letterIndex += token.length;
          return (
            <span key={`space-${tokenIndex}`} className="lego-space" aria-hidden="true">
              {"\u00A0"}
            </span>
          );
        }

        return (
          <span key={`word-${tokenIndex}`} className="lego-word">
            {Array.from(token).map((letter) => {
              const index = letterIndex;
              letterIndex += 1;
              return (
                <span
                  key={`${letter}-${index}`}
                  className="lego-letter"
                  style={{ "--i": index } as CSSProperties}
                  aria-hidden="true"
                >
                  {letter}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
