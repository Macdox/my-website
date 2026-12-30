"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { starPoints } from "@/components/project-page/star";

const WORDS = ["POW!", "WOW!", "BAM!", "BOOM!", "YEAH!"];
const COLOURS = ["#ffd600", "#ff4500", "#8ec5ff", "#ffffff", "#c27aff"];
const STAR = starPoints(12, 50, 50, 0.66);

type Hit = { id: number; x: number; y: number };

/** The festival's graffiti wall. It leans with the mouse, and every tap lands a comic burst. */
export default function WallHero() {
  const reducedMotion = useReducedMotion();
  const [hits, setHits] = useState<Hit[]>([]);
  const nextId = useRef(0);
  const x = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  const land = (left: number, top: number) => {
    const id = nextId.current++;
    setHits((now) => [...now.slice(-5), { id, x: left, y: top }]);
    setTimeout(() => setHits((now) => now.filter((hit) => hit.id !== id)), 1100);
  };

  const lean = (event: PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width - 0.5) * -28);
    y.set(((event.clientY - box.top) / box.height - 0.5) * -18);
  };

  return (
    <div className="comic-dots">
      <button
        type="button"
        aria-label="Hit the graffiti wall"
        onPointerMove={lean}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          // A keyboard press has no position, so it lands in the middle
          const fromKeyboard = event.detail === 0;
          land(
            fromKeyboard ? 50 : ((event.clientX - box.left) / box.width) * 100,
            fromKeyboard ? 50 : ((event.clientY - box.top) / box.height) * 100
          );
        }}
        className="relative block h-[clamp(20rem,64svh,46rem)] w-full cursor-crosshair overflow-hidden bg-black [clip-path:polygon(0_0,100%_0,100%_90%,0_100%)] focus-visible:outline-8 focus-visible:-outline-offset-8 focus-visible:outline-[#ffd600]"
      >
        <span className="absolute inset-0 bottom-1.5 block overflow-hidden [clip-path:polygon(0_0,100%_0,100%_90%,0_100%)]">
          <motion.span className="absolute -inset-5 block" style={{ x, y }}>
            <Image
              src="/pratishtha/wall.webp"
              alt=""
              fill
              priority
              sizes="(max-aspect-ratio: 2/1) 140svh, 100vw"
              className="object-cover"
            />
          </motion.span>
          <AnimatePresence>
            {hits.map((hit) => (
              <motion.span
                key={hit.id}
                className="pointer-events-none absolute grid h-36 w-36 place-items-center md:h-48 md:w-48"
                style={{ left: `${hit.x}%`, top: `${hit.y}%`, translateX: "-50%", translateY: "-50%" }}
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: hit.id % 2 ? 10 : -10 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 480, damping: 16 }}
              >
                <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100">
                  <polygon points={STAR} transform="translate(3 4)" />
                  <polygon points={STAR} fill={COLOURS[hit.id % 5]} stroke="#000" strokeWidth="2.5" />
                </svg>
                <span className="comic-title relative text-3xl leading-none text-black md:text-4xl">
                  {WORDS[hit.id % 5]}
                </span>
              </motion.span>
            ))}
          </AnimatePresence>
        </span>
      </button>
    </div>
  );
}
