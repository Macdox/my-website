"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const FIELDS = [
  { label: "Name", value: "Sample Patient" },
  { label: "Email", value: "patient@example.com" },
  { label: "Phone number", value: "00000 00000" },
];
const LENGTHS = FIELDS.map((field) => field.value.length);
const TOTAL = LENGTHS.reduce((sum, length) => sum + length, 0);
// A short pause on the filled form before it is sent
const SENT = TOTAL + 10;

/** The clinic's three-field booking form, filling itself in with sample details. */
export default function BookingDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const progress = reducedMotion ? SENT : typed;
  const sent = progress >= SENT;

  useEffect(() => {
    if (!inView || reducedMotion || typed >= SENT) return;
    const timer = setTimeout(() => setTyped(typed + 1), 55);
    return () => clearTimeout(timer);
  }, [inView, reducedMotion, typed]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-md rounded-2xl bg-white p-6 text-[#074264] sm:p-8">
      <p className="text-3xl font-bold">Book appointment</p>
      <div className="mt-6 space-y-4">
        {FIELDS.map((field, i) => {
          const start = LENGTHS.slice(0, i).reduce((sum, length) => sum + length, 0);
          const count = Math.max(0, Math.min(field.value.length, progress - start));
          const typing = progress >= start && progress < start + field.value.length && inView;
          return (
            <div key={field.label}>
              <p className="font-medium">{field.label}</p>
              <p
                className={`mt-1 h-12 rounded-xl border-2 px-4 text-xl font-medium leading-[2.6rem] transition-colors ${
                  typing ? "border-[#046d5d]" : "border-[#8fa9b7]"
                }`}
              >
                {field.value.slice(0, count)}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex min-h-12 items-center gap-5">
        <motion.p
          className="flex h-12 items-center rounded-full bg-[#046d5d] px-7 text-xl font-bold text-white"
          animate={{ scale: progress === SENT - 2 && !reducedMotion ? 0.92 : 1 }}
        >
          {sent ? "Sent" : "Book"}
          {sent && <i className="fas fa-check ml-3 text-base" aria-hidden="true" />}
        </motion.p>
        {sent && !reducedMotion && (
          <button
            type="button"
            onClick={() => setTyped(0)}
            className="min-h-11 text-lg font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046d5d]"
          >
            Play again
          </button>
        )}
      </div>
    </div>
  );
}
