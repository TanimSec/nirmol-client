"use client";

import { motion, useReducedMotion } from "motion/react";
import { STREAM_COLORS, streamVar } from "@/lib/streams";

const lanes = STREAM_COLORS.slice(0, 6);
const WIDTH = 1200;
const SPLIT = 850;

/** The lines travel as one bundle, then each stream leaves in its own lane at the last step. */
export function SortingLine() {
  const still = useReducedMotion();

  return (
    <motion.svg
      initial={still ? false : { clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      viewBox={`0 0 ${WIDTH} 132`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-24 w-full lg:h-32"
    >
      {lanes.map((stream, index) => {
        const bundled = 66 + (index - 2.5) * 7;
        const sorted = 66 + (index - 2.5) * 23;
        return (
          <path
            key={stream}
            d={`M0 ${bundled}H${SPLIT}C${SPLIT + 90} ${bundled} ${SPLIT + 70} ${sorted} ${SPLIT + 170} ${sorted}H${WIDTH}`}
            fill="none"
            stroke={streamVar(stream)}
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </motion.svg>
  );
}
