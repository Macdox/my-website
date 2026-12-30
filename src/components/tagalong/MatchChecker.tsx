"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DETOUR_LIMIT = 6;
const MAX_RIDERS = 3;

const control =
  "rounded-md border border-[#3a4a86] px-3 py-2 text-sm font-medium text-white transition-colors hover:border-[#b6ff3c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b6ff3c]";

function Verdict({ pass }: { pass: boolean }) {
  return (
    <motion.span
      key={String(pass)}
      initial={{ rotateX: 90 }}
      animate={{ rotateX: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className={`inline-block w-16 rounded-md py-1.5 text-center text-sm font-bold ${
        pass ? "bg-[#b6ff3c] text-[#0b1433]" : "bg-white text-[#0b1433]"
      }`}
    >
      {pass ? "YES" : "NO"}
    </motion.span>
  );
}

export default function MatchChecker() {
  const [optIn, setOptIn] = useState({ A: true, B: true });
  const [pickupFirst, setPickupFirst] = useState(true);
  const [detour, setDetour] = useState(4);
  const [riders, setRiders] = useState(2);

  const rules = [
    {
      name: "Mutual opt-in",
      text: "Both riders explicitly opt in to each other's preferences.",
      pass: optIn.A && optIn.B,
      input: (
        <div className="flex flex-wrap gap-2">
          {(["A", "B"] as const).map((rider) => (
            <button
              key={rider}
              type="button"
              aria-pressed={optIn[rider]}
              onClick={() => setOptIn((prev) => ({ ...prev, [rider]: !prev[rider] }))}
              className={control}
            >
              Rider {rider}: {optIn[rider] ? "in" : "out"}
            </button>
          ))}
        </div>
      ),
    },
    {
      name: "Stop order",
      text: "Pickup must come before each rider's drop-off.",
      pass: pickupFirst,
      input: (
        <button
          type="button"
          onClick={() => setPickupFirst((prev) => !prev)}
          aria-label={`Swap stops. Current order: ${pickupFirst ? "pickup, then drop-off" : "drop-off, then pickup"}`}
          className={`${control} flex items-center gap-2`}
        >
          {(pickupFirst ? ["Pickup", "Drop"] : ["Drop", "Pickup"]).map((stop, i) => (
            <motion.span key={stop} layout className="flex items-center gap-2">
              {i === 1 && <span aria-hidden="true">→</span>}
              {stop}
            </motion.span>
          ))}
          <i className="fas fa-right-left ml-1 text-xs text-[#b6ff3c]" aria-hidden="true" />
        </button>
      ),
    },
    {
      name: "Detour limit",
      text: `Every rider stays within their agreed limit. Here, ${DETOUR_LIMIT} minutes.`,
      pass: detour <= DETOUR_LIMIT,
      input: (
        <label className="flex items-center gap-3 text-sm font-medium text-white">
          <input
            type="range"
            min={0}
            max={12}
            value={detour}
            onChange={(e) => setDetour(Number(e.target.value))}
            aria-label="Detour in minutes"
            className="h-6 w-28 cursor-pointer accent-[#b6ff3c]"
          />
          <span className="w-14 tabular-nums">{detour} min</span>
        </label>
      ),
    },
    {
      name: "Capacity",
      text: `A pool carries at most ${MAX_RIDERS} passengers.`,
      pass: riders <= MAX_RIDERS,
      input: (
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Remove a rider"
            disabled={riders <= 2}
            onClick={() => setRiders((n) => n - 1)}
            className={`${control} disabled:opacity-40`}
          >
            −
          </button>
          <span className="w-16 text-center text-sm font-medium tabular-nums text-white">
            {riders} riders
          </span>
          <button
            type="button"
            aria-label="Add a rider"
            disabled={riders >= 5}
            onClick={() => setRiders((n) => n + 1)}
            className={`${control} disabled:opacity-40`}
          >
            +
          </button>
        </div>
      ),
    },
  ];

  const failed = rules.filter((rule) => !rule.pass);
  const matched = failed.length === 0;

  return (
    <div className="grid items-stretch gap-10 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <ul>
          {rules.map((rule) => (
            <li
              key={rule.name}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 border-b border-[#25346b] py-5 sm:grid-cols-[1fr_13.5rem_auto]"
            >
              <div>
                <h3 className="ta-display text-xl">{rule.name}</h3>
                <p className="mt-1 text-sm text-[#a9b4d6]">{rule.text}</p>
              </div>
              <div className="order-last col-span-2 sm:order-none sm:col-span-1">{rule.input}</div>
              <Verdict pass={rule.pass} />
            </li>
          ))}
        </ul>
        <div aria-live="polite" className="mt-6 min-h-20">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={failed.map((rule) => rule.name).join() || "matched"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className={`text-lg font-semibold ${matched ? "text-[#b6ff3c]" : "text-white"}`}
            >
              {matched
                ? "All four pass. Pool confirmed, stops sequenced and offered to an eligible driver."
                : `Combination rejected: ${failed.map((rule) => rule.name.toLowerCase()).join(", ")}.`}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative min-h-80 overflow-hidden rounded-xl bg-[#04102b]">
        <motion.div
          className="absolute inset-0"
          animate={
            matched
              ? { x: 0, opacity: 1, filter: "grayscale(0)" }
              : { x: -28, opacity: 0.4, filter: "grayscale(1)" }
          }
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        >
          <Image
            src="/tagalong/auto.webp"
            alt="Illustration of three passengers sharing an auto-rickshaw"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover object-[60%_45%]"
          />
        </motion.div>
      </div>
    </div>
  );
}
