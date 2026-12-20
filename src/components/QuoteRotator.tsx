import { useEffect, useState } from "react";
import type { PhilosophicalQuote } from "../../content/quotes";

const INTERVAL_MS = 30_000;
const FADE_MS = 420;

type QuoteRotatorProps = {
  quotes: PhilosophicalQuote[];
};

export default function QuoteRotator({ quotes }: QuoteRotatorProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (quotes.length < 2) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fadeTimer = 0;

    const interval = window.setInterval(() => {
      if (reduceMotion) {
        setIndex((current) => (current + 1) % quotes.length);
        return;
      }

      setVisible(false);
      fadeTimer = window.setTimeout(() => {
        setIndex((current) => (current + 1) % quotes.length);
        setVisible(true);
      }, FADE_MS);
    }, INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(fadeTimer);
    };
  }, [quotes.length]);

  const quote = quotes[index];
  if (!quote) return null;

  return (
    <figure className={visible ? "quote-rotator is-visible" : "quote-rotator"} aria-live="off">
      <blockquote>
        <p>{quote.text}</p>
      </blockquote>
      <figcaption>{quote.author}</figcaption>
    </figure>
  );
}
