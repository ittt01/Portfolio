import { useEffect, useState } from "react";

export function useTyping(phrases, reducedMotion) {
  const [text, setText] = useState(phrases[0] || "");

  useEffect(() => {
    if (!phrases.length) return;
    if (reducedMotion) {
      setText(phrases[0]);
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function tick() {
      const current = phrases[phraseIndex] || "";
      if (!deleting) {
        setText(current.slice(0, charIndex + 1));
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 55);
      } else {
        setText(current.slice(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timer = setTimeout(tick, 400);
          return;
        }
        timer = setTimeout(tick, 28);
      }
    }

    tick();
    return () => clearTimeout(timer);
  }, [phrases, reducedMotion]);

  return text;
}
