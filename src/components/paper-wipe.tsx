"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * The navy → light hand-off from the reference: a giant title, then a skewed
 * light "paper" panel that straightens out as it scrolls into view.
 */
export function PaperWipe({ title, children }: { title: ReactNode; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target: panel, offset: ["start end", "start 15%"] });

  const clipPath = useTransform(enter, (v) => {
    const t = 1 - Math.min(Math.max(v, 0), 1);
    return `polygon(0 ${(t * 14).toFixed(2)}%, 100% 0, 100% 100%, 0 100%)`;
  });
  const titleScale = useTransform(enter, [0, 1], [1, 0.82]);
  const titleOpacity = useTransform(enter, [0, 0.8], [1, 0]);

  return (
    <>
      <div className="flex h-[60vh] items-center justify-center overflow-hidden px-4">
        <motion.p
          aria-hidden
          style={reduce ? undefined : { scale: titleScale, opacity: titleOpacity }}
          className="text-[17vw] leading-none font-extrabold tracking-tighter text-fg lg:text-[13rem]"
        >
          {title}
        </motion.p>
      </div>
      <motion.div
        ref={panel}
        style={reduce ? undefined : { clipPath }}
        className="paper relative -mt-[12vh] bg-bg text-fg"
      >
        <div aria-hidden className="topo-bg pointer-events-none absolute inset-0" />
        <div className="relative">{children}</div>
      </motion.div>
    </>
  );
}
