"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";

const KNEE = { x: 370, y: 300 };
const SHIN = 176;
const MAX = 120;

const at = (deg: number, length: number) => ({
  x: Number((KNEE.x + length * Math.cos((deg * Math.PI) / 180)).toFixed(1)),
  y: Number((KNEE.y + length * Math.sin((deg * Math.PI) / 180)).toFixed(1)),
});

const TICKS = Array.from({ length: MAX / 15 + 1 }, (_, i) => {
  const from = at(i * 15, 112);
  const to = at(i * 15, i % 2 ? 122 : 132);
  return `M${from.x} ${from.y}L${to.x} ${to.y}`;
}).join("");

/** A seated figure whose knee you can bend, measured the way a physiotherapist's goniometer does. */
export default function KneeBend() {
  const reducedMotion = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const idle = useRef<AnimationPlaybackControls | null>(null);
  const dragging = useRef(false);
  const bend = useMotionValue(90);
  const [degrees, setDegrees] = useState(90);
  useMotionValueEvent(bend, "change", (value) => setDegrees(Math.round(value)));

  const ankleX = useTransform(bend, (deg) => at(deg, SHIN).x);
  const ankleY = useTransform(bend, (deg) => at(deg, SHIN).y);
  const toeX = useTransform(bend, (deg) => at(deg, SHIN).x + 52 * Math.sin((deg * Math.PI) / 180));
  const toeY = useTransform(bend, (deg) => at(deg, SHIN).y - 52 * Math.cos((deg * Math.PI) / 180));
  const wedge = useTransform(bend, (deg) => {
    const start = at(0, 96);
    const end = at(Math.max(deg, 0.5), 96);
    return `M${KNEE.x} ${KNEE.y}L${start.x} ${start.y}A96 96 0 0 1 ${end.x} ${end.y}Z`;
  });

  // Swings gently until someone takes hold of it
  useEffect(() => {
    if (reducedMotion) return;
    idle.current = animate(bend, [90, 12, 90], {
      duration: 6,
      delay: 1.2,
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => idle.current?.stop();
  }, [bend, reducedMotion]);

  const take = (value: number) => {
    idle.current?.stop();
    bend.set(Math.min(MAX, Math.max(0, value)));
  };

  const follow = (event: PointerEvent) => {
    const matrix = svg.current?.getScreenCTM();
    if (!dragging.current || !matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const angle = (Math.atan2(point.y - KNEE.y, point.x - KNEE.x) * 180) / Math.PI;
    // Past the back of the thigh the angle wraps round to negative
    take(angle < -90 ? MAX : angle);
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <svg ref={svg} viewBox="60 0 530 530" className="w-full overflow-visible" fill="none" strokeLinecap="round">
        <title>A seated figure with a movable knee</title>
        <path d="M86 372H264M112 372V506M238 372V506" stroke="#1a6186" strokeWidth="14" />
        <motion.path d={wedge} fill="#4db6ac" fillOpacity="0.35" />
        <path d={TICKS} stroke="#a9d8d3" strokeWidth="4" />
        <circle cx="196" cy="62" r="42" fill="#ffffff" />
        <path d="M180 146C168 196 166 246 176 306" stroke="#ffffff" strokeWidth="58" />
        <path d="M184 158C196 214 226 246 286 256" stroke="#c9dde6" strokeWidth="26" />
        <path d={`M178 312L${KNEE.x} ${KNEE.y}`} stroke="#ffffff" strokeWidth="50" />
        <motion.line x1={ankleX} y1={ankleY} x2={toeX} y2={toeY} stroke="#4db6ac" strokeWidth="28" />
        <motion.line x1={KNEE.x} y1={KNEE.y} x2={ankleX} y2={ankleY} stroke="#4db6ac" strokeWidth="42" />
        <circle cx={KNEE.x} cy={KNEE.y} r="11" fill="#074264" />
        <motion.circle
          cx={ankleX}
          cy={ankleY}
          r="46"
          fill="transparent"
          className="cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={(event) => {
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            follow(event);
          }}
          onPointerMove={follow}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        />
      </svg>
      <div className="mt-4 flex items-center gap-5">
        <label htmlFor="knee-bend" className="shrink-0 text-xl font-medium">
          Bend the knee
        </label>
        <input
          id="knee-bend"
          type="range"
          min={0}
          max={MAX}
          value={degrees}
          aria-valuetext={`${degrees} degrees`}
          onChange={(event) => take(Number(event.target.value))}
          className="physio-range min-w-0 flex-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        />
        <output htmlFor="knee-bend" className="w-16 shrink-0 text-right text-4xl font-bold tabular-nums">
          {degrees}&deg;
        </output>
      </div>
    </div>
  );
}
