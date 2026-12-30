"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion } from "framer-motion";

const COLUMNS = [9, 23, 37, 63, 77, 91];
// Pegs 0 to 5 are the left side, 6 to 11 the right side
const PEGS = [0, 1].flatMap((side) =>
  [30, 74].flatMap((y) => [0, 1, 2].map((i) => ({ x: COLUMNS[side * 3 + i], y })))
);
const HOME = [0, 1, 2, 3, 4, 5];
const isRight = (peg: number) => peg >= 6;

type Held = { ring: number; x: number; y: number };

export default function PegTransfer() {
  const board = useRef<HTMLDivElement>(null);
  const [rings, setRings] = useState(HOME);
  const [held, setHeld] = useState<Held | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const moved = useRef(false);

  const transfers = rings.filter(isRight).length;
  const finished = transfers === rings.length;
  const running = started && !finished;

  useEffect(() => {
    if (!running) return;
    const from = performance.now() - time * 1000;
    const timer = setInterval(() => setTime((performance.now() - from) / 1000), 100);
    return () => clearInterval(timer);
    // The clock keeps its own start point, so it must not restart on every tick
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const place = (ring: number, peg: number | null) => {
    if (peg === rings[ring]) return;
    if (peg === null || rings.includes(peg)) {
      setErrors((count) => count + 1);
      return;
    }
    setRings((now) => now.map((at, i) => (i === ring ? peg : at)));
  };

  const locate = (event: PointerEvent) => {
    const box = board.current!.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    };
  };

  const release = (event: PointerEvent) => {
    if (!held) return;
    const { ring } = held;
    setHeld(null);
    if (!moved.current) {
      setSelected(selected === ring ? null : ring);
      return;
    }
    setSelected(null);
    const box = board.current!.getBoundingClientRect();
    const at = locate(event);
    const gaps = PEGS.map((peg) => Math.hypot(((peg.x - at.x) * box.width) / 100, ((peg.y - at.y) * box.height) / 100));
    const nearest = gaps.indexOf(Math.min(...gaps));
    place(ring, gaps[nearest] < 48 ? nearest : null);
  };

  const reset = () => {
    setRings(HOME);
    setSelected(null);
    setErrors(0);
    setTime(0);
    setStarted(false);
  };

  return (
    <div>
      <div
        ref={board}
        className="relative aspect-[5/4] rounded-3xl bg-[#1d4fd7] sm:aspect-[2/1]"
      >
        <div aria-hidden="true" className="absolute inset-y-6 left-1/2 border-l-4 border-dotted border-white/50" />
        {PEGS.map((peg, i) => (
          <button
            key={i}
            type="button"
            tabIndex={selected === null ? -1 : 0}
            aria-label={`${isRight(i) ? "Right" : "Left"} peg ${(i % 6) + 1}${rings.includes(i) ? ", taken" : ""}`}
            onClick={() => {
              if (selected === null) return;
              place(selected, i);
              setSelected(null);
            }}
            className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
            style={{ left: `${peg.x}%`, top: `${peg.y}%` }}
          >
            <span
              className={`block h-4 w-4 rounded-full transition-transform ${
                selected !== null && !rings.includes(i) ? "scale-150 bg-[#ffd3cd]" : "bg-white"
              }`}
            />
          </button>
        ))}
        {rings.map((peg, ring) => {
          const inHand = held?.ring === ring;
          const at = inHand ? held : PEGS[peg];
          return (
            <motion.button
              key={ring}
              type="button"
              aria-label={`Ring ${ring + 1}, on ${isRight(peg) ? "right" : "left"} peg ${(peg % 6) + 1}`}
              aria-pressed={selected === ring}
              className="absolute -ml-[21px] -mt-[21px] h-[42px] w-[42px] cursor-grab touch-none rounded-full border-[11px] border-[#ff8c97] focus-visible:outline-4 focus-visible:outline-white active:cursor-grabbing md:-ml-8 md:-mt-8 md:h-16 md:w-16 md:border-[17px]"
              initial={false}
              animate={{
                left: `${at.x}%`,
                top: `${at.y}%`,
                scale: inHand || selected === ring ? 1.18 : 1,
              }}
              transition={{
                left: inHand ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 24 },
                top: inHand ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 24 },
              }}
              style={{ zIndex: inHand ? 3 : 2 }}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                moved.current = false;
                setStarted(true);
                setHeld({ ring, ...locate(event) });
              }}
              onPointerMove={(event) => {
                if (!inHand) return;
                const next = locate(event);
                if (Math.hypot(next.x - PEGS[peg].x, next.y - PEGS[peg].y) > 5) moved.current = true;
                setHeld({ ring, ...next });
              }}
              onPointerUp={release}
              onPointerCancel={() => setHeld(null)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setStarted(true);
                setSelected(selected === ring ? null : ring);
              }}
            />
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <dl className="flex gap-8 md:gap-14">
          {[
            ["Time", `${time.toFixed(1)}s`],
            ["Transfers", `${transfers} of 6`],
            ["Errors", `${errors}`],
          ].map(([name, value]) => (
            <div key={name}>
              <dt className="text-lg">{name}</dt>
              <dd className="text-2xl font-bold tabular-nums md:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={reset}
          className="min-h-12 rounded-full bg-[#4a0d1a] px-6 text-lg font-bold text-[#fff3ef] transition-colors hover:bg-[#731a2c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a0d1a]"
        >
          {finished ? "Try again" : "Reset"}
        </button>
      </div>
      <p aria-live="polite" className="mt-4 min-h-7 text-lg font-bold">
        {finished ? `All six moved in ${time.toFixed(1)} seconds with ${errors} ${errors === 1 ? "error" : "errors"}.` : ""}
      </p>
    </div>
  );
}
