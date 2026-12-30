"use client";

import { useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Lobe = {
  name: string;
  text: string;
  path: string;
  veins: string;
  fill: string;
  dot: [number, number];
  /** Where the lobe goes when the model is pulled apart. */
  away: [number, number];
  /** How far it shifts as the view turns. */
  depth: number;
};

// Drawn as you face the person, so their right lung is on the left
const LOBES: Lobe[] = [
  {
    name: "Right lung, upper lobe",
    text: "The horizontal fissure separates it from the middle lobe.",
    path: "M232 92C188 82 126 140 102 230L258 268C267 208 264 118 232 92Z",
    veins: "M246 214C214 196 188 190 158 196M222 199C214 170 210 150 214 128M190 191C178 176 168 172 154 172",
    fill: "#d7263d",
    dot: [198, 170],
    away: [-34, -44],
    depth: 14,
  },
  {
    name: "Right lung, middle lobe",
    text: "Only the right lung has a middle lobe.",
    path: "M99 244L258 282C262 316 264 342 263 366C208 356 138 322 92 284Z",
    veins: "M252 322C214 316 176 300 140 278M206 311C190 296 180 288 166 270",
    fill: "#ee6a78",
    dot: [204, 306],
    away: [-72, -2],
    depth: 24,
  },
  {
    name: "Right lung, lower lobe",
    text: "It lies below the oblique fissure and rests on the diaphragm.",
    path: "M88 299C136 338 206 372 263 382C266 410 263 428 252 440C200 424 130 440 76 474C68 410 72 350 88 299Z",
    veins: "M250 402C206 392 158 386 112 392M186 390C160 370 140 360 118 346M160 388C146 404 132 418 110 430",
    fill: "#b3182f",
    dot: [168, 396],
    away: [-36, 46],
    depth: 10,
  },
  {
    name: "Left lung, upper lobe",
    text: "Its inner edge curves around the heart, forming the cardiac notch.",
    path: "M368 92C412 82 474 140 498 230C503 250 507 268 509 286C460 300 400 330 352 374C376 330 350 312 341 276C335 214 336 118 368 92Z",
    veins: "M354 214C386 196 412 190 442 196M378 199C386 170 390 150 386 128M414 191C436 214 450 232 462 258M426 206C410 236 400 262 396 292",
    fill: "#d7263d",
    dot: [420, 180],
    away: [40, -38],
    depth: 14,
  },
  {
    name: "Left lung, lower lobe",
    text: "The oblique fissure separates it from the upper lobe.",
    path: "M511 303C520 360 530 412 524 474C470 440 408 424 356 440C347 426 345 408 351 392C400 346 462 318 511 303Z",
    veins: "M362 404C400 392 448 386 492 392M420 390C444 370 462 358 484 344M446 388C460 404 474 418 494 432",
    fill: "#b3182f",
    dot: [438, 394],
    away: [42, 46],
    depth: 10,
  },
];

function LobeShape({
  lobe,
  apart,
  turn,
  open,
  onOpen,
}: {
  lobe: Lobe;
  apart: MotionValue<number>;
  turn: MotionValue<number>;
  open: boolean;
  onOpen: () => void;
}) {
  const x = useTransform(() => apart.get() * lobe.away[0] + turn.get() * lobe.depth);
  const y = useTransform(() => apart.get() * lobe.away[1]);
  const [cx, cy] = lobe.dot;

  return (
    <motion.g
      style={{ x, y }}
      role="button"
      tabIndex={0}
      aria-label={lobe.name}
      aria-pressed={open}
      className="group cursor-pointer outline-none"
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onOpen();
      }}
    >
      <path d={lobe.path} fill={lobe.fill} stroke={lobe.fill} strokeWidth="10" strokeLinejoin="round" />
      <path d={lobe.veins} stroke="#ffd3cd" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path
        d={lobe.path}
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinejoin="round"
        className={`transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <circle cx={cx} cy={cy} r="17" fill="#ffffff" />
      <motion.circle cx={cx} cy={cy} fill="#1d4fd7" initial={false} animate={{ r: open ? 13 : 9 }} />
    </motion.g>
  );
}

/** A lung model you can look around, pull apart and inspect, like the prototype's anatomy module. */
export default function Lungs() {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [pulled, setPulled] = useState(35);
  const apart = useSpring(0.35, { stiffness: 160, damping: 20 });
  const turn = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const tip = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const rotateY = useTransform(turn, (value) => value * 16);
  const rotateX = useTransform(tip, (value) => value * -12);

  const look = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    turn.set(((event.clientX - box.left) / box.width) * 2 - 1);
    tip.set(((event.clientY - box.top) / box.height) * 2 - 1);
  };

  return (
    <div
      onPointerMove={look}
      onPointerLeave={() => {
        turn.set(0);
        tip.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY, transformPerspective: 900 }}>
        <svg viewBox="-20 -10 640 550" className="w-full overflow-visible">
          <title>A lung model with five lobes</title>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M300 6V166M300 166C282 196 256 212 214 226M300 166C318 196 344 212 386 226M246 214C222 280 206 340 178 398M354 214C378 280 398 340 430 398M224 282L166 292"
              stroke="#4a0d1a"
              strokeWidth="34"
            />
            <path
              d="M300 6V166M300 166C282 196 256 212 214 226M300 166C318 196 344 212 386 226M246 214C222 280 206 340 178 398M354 214C378 280 398 340 430 398M224 282L166 292"
              stroke="#fff3ef"
              strokeWidth="22"
            />
            <path d="M292 24h16M292 46h16M292 68h16M292 90h16M292 112h16M292 134h16" stroke="#4a0d1a" strokeWidth="4" />
          </g>
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "50% 55%" }}
            animate={reducedMotion ? undefined : { scale: [1, 1.022, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {LOBES.map((lobe, i) => (
              <LobeShape
                key={lobe.name}
                lobe={lobe}
                apart={apart}
                turn={turn}
                open={i === open}
                onOpen={() => setOpen(i)}
              />
            ))}
          </motion.g>
        </svg>
      </motion.div>
      <div aria-live="polite" className="mt-4 min-h-24 rounded-2xl bg-[#4a0d1a] px-5 py-4 text-[#fff3ef]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={open}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.16 }}
          >
            <p className="text-lg font-bold">{LOBES[open].name}</p>
            <p className="mt-0.5 text-lg">{LOBES[open].text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <label className="mt-3 flex items-center gap-5 text-lg font-bold">
        <span className="shrink-0">Pull apart</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pulled}
          onChange={(event) => {
            const value = Number(event.target.value);
            setPulled(value);
            apart.set(value / 100);
          }}
          className="vr-range min-w-0 flex-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4fd7]"
        />
      </label>
    </div>
  );
}
