'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export function ValueCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    // Extract numbers and suffixes (e.g., "98%" -> 98, "%")
    const match = value.match(/(\d+)(.*)/);
    if (!match || !ref.current) return;

    const targetValue = parseInt(match[1]);
    const suffix = match[2];

    const obj = { val: 0 };
    gsap.to(obj, {
      val: targetValue,
      duration: 2,
      delay: 1.5, // Start after main heading reveal
      ease: "power4.out",
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = Math.round(obj.val) + suffix;
        }
      }
    });
  }, [value]);

  return <span ref={ref}>0</span>;
}
