"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useSpring } from "framer-motion";

// Coordinates traced from the route printed on map.webp (1180 x 667 space).
const HUB = [471, 282];
const RIDERS = [
  [222, 66],
  [126, 265],
  [282, 446],
];
const ROUTE = [
  HUB,
  [503, 318],
  [547, 334],
  [616, 357],
  [671, 377],
  [722, 403],
  [761, 427],
  [819, 449],
  [887, 474],
  [984, 506],
  [1063, 536],
];

export default function HeroMap() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(ref);
  const x = useSpring(0, { stiffness: 60, damping: 18 });
  const y = useSpring(0, { stiffness: 60, damping: 18 });
  const moving = inView && !reducedMotion;

  return (
    <div
      ref={ref}
      className="relative h-full w-full overflow-hidden"
      onPointerMove={(e) => {
        if (reducedMotion || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - box.left) / box.width - 0.5) * -36);
        y.set(((e.clientY - box.top) / box.height - 0.5) * -36);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.svg
        className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
        style={{ x, y }}
        viewBox="370 20 560 627"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="City map with three riders meeting at one pickup and continuing along a shared route"
      >
        <image href="/tagalong/map.webp" width="1180" height="667" />
        {moving && (
          <>
            {RIDERS.map(([cx, cy], i) => (
              <motion.circle
                key={cx}
                r="6"
                fill="#ffffff"
                initial={{ cx, cy, opacity: 0 }}
                animate={{ cx: [cx, HUB[0]], cy: [cy, HUB[1]], opacity: [1, 1] }}
                transition={{
                  duration: 2.2,
                  delay: i * 0.25,
                  repeat: Infinity,
                  repeatDelay: 5.8,
                  ease: "easeInOut",
                }}
              />
            ))}
            <motion.circle
              fill="none"
              stroke="#b6ff3c"
              strokeWidth="3"
              cx={HUB[0]}
              cy={HUB[1]}
              initial={{ r: 8, opacity: 0 }}
              animate={{ r: [8, 60], opacity: [1, 0] }}
              transition={{ duration: 1.2, delay: 2.5, repeat: Infinity, repeatDelay: 6.8 }}
            />
            <motion.circle
              r="11"
              fill="#ffffff"
              stroke="#0b1433"
              strokeWidth="4"
              initial={{ cx: HUB[0], cy: HUB[1], opacity: 0 }}
              animate={{
                cx: ROUTE.map((p) => p[0]),
                cy: ROUTE.map((p) => p[1]),
                opacity: ROUTE.map(() => 1),
              }}
              transition={{
                duration: 5,
                delay: 2.7,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "linear",
              }}
            />
          </>
        )}
      </motion.svg>
    </div>
  );
}
