import { useEffect, useState } from "react";
import type { PhilosophicalQuote } from "../../content/quotes";

const INTERVAL_MS = 30_000;
const FADE_MS = 420;

type QuoteRotatorProps = {
  quotes: PhilosophicalQuote[];
};

function randomIndex(length: number, exclude?: number) {
  if (length <= 1) return 0;
  if (exclude === undefined || exclude < 0 || exclude >= length) {
    return Math.floor(Math.random() * length);
  }
  const offset = 1 + Math.floor(Math.random() * (length - 1));
  return (exclude + offset) % length;
}

export default function QuoteRotator({ quotes }: QuoteRotatorProps) {
  const [index, setIndex] = useState(() => randomIndex(quotes.length));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (quotes.length < 2) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fadeTimer = 0;

    const interval = window.setInterval(() => {
      if (reduceMotion) {
        setIndex((current) => randomIndex(quotes.length, current));
        return;
      }

      setVisible(false);
      fadeTimer = window.setTimeout(() => {
        setIndex((current) => randomIndex(quotes.length, current));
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
