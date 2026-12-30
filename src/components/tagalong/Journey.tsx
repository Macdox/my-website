"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const STEPS = [
  { title: "Enter your trip", text: "Enter pickup, destination and pooling preferences." },
  { title: "Check the route", text: "Check route overlap, stop order, detour and capacity." },
  { title: "Form a pool", text: "Create a pool of up to three compatible riders." },
  {
    title: "Offer the trip",
    text: "Sequence stops, calculate segment fares and offer the trip to an eligible driver.",
  },
];

// The road is a sine wave, so each step sits on the outside of one of its bends.
const roadX = (t: number) => 50 + 38 * Math.sin(t * Math.PI * 4);
const ROAD = Array.from({ length: 81 }, (_, i) => {
  const t = i / 80;
  return `${i ? "L" : "M"}${roadX(t).toFixed(2)} ${(t * 100).toFixed(2)}`;
}).join(" ");
const stepAt = (i: number) => (i + 0.5) / STEPS.length;

function Road({ color, width }: { color: string; width: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={ROAD}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  const remaining = useTransform(progress, (t) => 100 - Math.min(1, Math.max(0, t)) * 100);
  const clipPath = useMotionTemplate`inset(-20px -20px ${remaining}% -20px)`;
  const left = useTransform(progress, (t) => `${roadX(t)}%`);
  const top = useTransform(progress, (t) => `${t * 100}%`);

  useMotionValueEvent(progress, "change", (t) => {
    setReached(STEPS.findLastIndex((_, i) => t >= stepAt(i) - 0.02));
  });

  return (
    <div ref={ref} className="relative mx-auto h-[720px] max-w-5xl md:h-[880px]">
      <div className="absolute inset-y-0 left-2 w-16 md:left-1/2 md:w-64 md:-translate-x-1/2">
        <Road color="#25346b" width={10} />
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <Road color="#b6ff3c" width={6} />
        </motion.div>
        <motion.span
          className="absolute z-10 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border-[7px] border-[#b6ff3c] bg-[#0b1433] shadow-[0_0_24px_#b6ff3c]"
          style={{ left, top }}
          aria-hidden="true"
        />
      </div>

      <ol>
        {STEPS.map((step, i) => {
          const onRight = i % 2 === 0;
          const active = i <= reached;
          return (
            <li
              key={step.title}
              className={`absolute left-28 right-0 -translate-y-1/2 md:w-[calc(50%-10rem)] ${
                onRight ? "md:left-auto md:right-0" : "md:left-0 md:right-auto md:text-right"
              }`}
              style={{ top: `${stepAt(i) * 100}%` }}
            >
              <div
                className={`flex items-start gap-4 transition-opacity duration-500 ${
                  onRight ? "" : "md:flex-row-reverse"
                } ${active ? "opacity-100" : "opacity-60"}`}
              >
                <span
                  className={`ta-display text-6xl leading-[0.8] transition-colors duration-500 md:text-8xl ${
                    active ? "text-[#b6ff3c]" : "text-[#7588d8]"
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="ta-display text-2xl md:text-3xl">{step.title}</h3>
                  <p className="mt-2 text-[#c3cce8]">{step.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
