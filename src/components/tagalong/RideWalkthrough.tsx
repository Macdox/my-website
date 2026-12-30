"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STAGES = [
  {
    name: "Request",
    passenger: "Sets pickup, drop-off and pooling preferences, then requests a ride.",
    driver: "Goes online and marks the vehicle as available.",
    system: "Express validates the request and PostgreSQL stores the booking.",
    proof: "Ride created",
  },
  {
    name: "Match",
    passenger: "Sees that the app is looking for compatible riders.",
    driver: "Stays available while the pool is worked out.",
    system:
      "PostGIS shortlists nearby bookings, OSRM calculates the real road routes, and the pooling algorithm tests each combination.",
  },
  {
    name: "Pool",
    passenger: "Sees the pool status and their own allocated fare.",
    driver: "Is considered for the pool once its stops are in order.",
    system:
      "Up to three compatible bookings join one pool. The fare engine divides the cost segment by segment.",
  },
  {
    name: "Assign",
    passenger: "Gets the driver's details as soon as the ride is accepted.",
    driver: "Receives the pickup and drop-off sequence, then accepts or rejects it.",
    system: "Socket.IO sends the driver's answer to every passenger in the pool.",
    proof: "Driver assigned",
  },
  {
    name: "Ride",
    passenger: "Follows the driver's location and each status change.",
    driver: "Shares location and updates the ride at every stop.",
    system: "Redis holds the latest location while Socket.IO streams updates to the pool.",
    proof: "Ride started",
  },
  {
    name: "Complete",
    passenger: "Finds the trip and its fare in ride history.",
    driver: "Closes the trip and sees it in their own history.",
    system: "PostgreSQL keeps the final record, and admins can inspect the ride and its proofs.",
    proof: "Ride completed",
  },
];

const LAST = STAGES.length - 1;
const position = (i: number) => `${((i + 0.5) / STAGES.length) * 100}%`;

const arrow =
  "h-12 w-12 rounded-lg border border-[#3a4a86] text-white transition-colors hover:border-[#b6ff3c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b6ff3c] disabled:opacity-40 disabled:hover:border-[#3a4a86]";

export default function RideWalkthrough() {
  const [index, setIndex] = useState(0);
  const stage = STAGES[index];

  const views = [
    { who: "Passenger", text: stage.passenger, line: "bg-[#b6ff3c]" },
    { who: "Driver", text: stage.driver, line: "bg-white" },
    { who: "Behind the scenes", text: stage.system, line: "bg-[#7588d8]" },
  ];

  return (
    <div>
      <div className="relative">
        <div
          className="absolute top-[22px] h-1 bg-[#25346b]"
          style={{ left: position(0), right: position(0) }}
        />
        <motion.div
          className="absolute top-[22px] h-1 bg-[#b6ff3c]"
          style={{ left: position(0) }}
          initial={false}
          animate={{ width: `${(index / STAGES.length) * 100}%` }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-2 z-10 -ml-4 h-8 w-8 rounded-full border-8 border-[#b6ff3c] bg-[#0b1433] shadow-[0_0_24px_#b6ff3c]"
          initial={false}
          animate={{ left: position(index) }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
        />
        <div className="grid grid-cols-6">
          {STAGES.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Stage ${i + 1}: ${item.name}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => setIndex(i)}
              className="group relative flex flex-col items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b6ff3c]"
            >
              <span className="flex h-12 items-center" aria-hidden="true">
                <span
                  className={`h-4 w-4 rounded-full transition-transform group-hover:scale-150 ${
                    i <= index ? "bg-[#b6ff3c]" : "bg-[#7588d8]"
                  }`}
                />
              </span>
              <span
                className={`ta-display hidden text-xl sm:block ${
                  i === index ? "text-white" : "text-[#a9b4d6]"
                }`}
              >
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 sm:mt-12" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.name}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.18 }}
            className="min-h-[29rem] sm:min-h-[26rem] md:min-h-56"
          >
            <h3 className="ta-display mb-6 text-3xl sm:hidden">{stage.name}</h3>
            <div className="grid gap-8 md:grid-cols-3">
              {views.map((view) => (
                <div key={view.who}>
                  <div className={`h-1 ${view.line}`} />
                  <h4 className="ta-display mt-4 text-2xl">{view.who}</h4>
                  <p className="mt-2 text-lg text-[#c3cce8]">{view.text}</p>
                </div>
              ))}
            </div>
            {stage.proof && (
              <p className="mt-7 w-fit rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#0b1433]">
                Proof recorded: {stage.proof}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous stage"
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
          className={arrow}
        >
          <i className="fas fa-arrow-left" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i === LAST ? 0 : i + 1))}
          className="h-12 rounded-lg bg-[#b6ff3c] px-6 font-semibold text-[#0b1433] transition-transform hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {index === LAST ? "Start again" : `Next: ${STAGES[index + 1].name}`}
        </button>
      </div>
    </div>
  );
}
