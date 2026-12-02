import { useState, useEffect } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Silky character-by-character typewriter hook.
 * Streams 1 character at `charMs` interval when `typing` is true;
 * resets cleanly to `initialChars` when `typing` resets to false and `preserveWhenDone` is false.
 */
export function useSmoothTypewriter(
  fullText,
  { typing = false, done = false, initialChars = 0, charMs = 26 } = {}
) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(initialChars);

  useEffect(() => {
    if (prefersReduced) return undefined;

    if (!typing) {
      const resetTimer = setTimeout(() => {
        setCount(done ? fullText.length : initialChars);
      }, 0);
      return () => clearTimeout(resetTimer);
    }

    let current = initialChars;
    const startTimer = setTimeout(() => {
      setCount(current);
    }, 0);

    const interval = setInterval(() => {
      current += 1;
      if (current >= fullText.length) {
        setCount(fullText.length);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, charMs);

    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [fullText, typing, done, initialChars, charMs, prefersReduced]);

  if (prefersReduced) {
    return done ? fullText : fullText.slice(0, initialChars);
  }
  if (done && !typing) {
    return fullText;
  }
  return fullText.slice(0, count);
}

