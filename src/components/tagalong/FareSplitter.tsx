"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const TRIP_KM = 12;
const RATE = 20;
const MIN_SHARED_KM = 1;

const rupees = (value: number) => `₹${Math.round(value)}`;
const percent = (km: number) => `${(km / TRIP_KM) * 100}%`;

export default function FareSplitter() {
  const [pickupB, setPickupB] = useState(3);
  const [dropA, setDropA] = useState(6);

  const shared = dropA - pickupB;
  const onlyA = pickupB;
  const onlyB = TRIP_KM - dropA;
  const fareA = (onlyA + shared / 2) * RATE;
  const fareB = (onlyB + shared / 2) * RATE;
  const equal = (TRIP_KM * RATE) / 2;
  const gap = Math.round(Math.abs(fareA - equal));

  const segments = [
    { label: "Rider A", km: onlyA, start: 0, bar: "bg-[#b6ff3c]", text: "text-[#b6ff3c]" },
    { label: "A + B", km: shared, start: pickupB, bar: "bg-white", text: "text-white" },
    { label: "Rider B", km: onlyB, start: dropA, bar: "bg-[#7588d8]", text: "text-[#a5b4f3]" },
  ];

  const riders = [
    { name: "Rider A", fare: fareA, bar: "bg-[#b6ff3c]", sum: `${onlyA} km alone + half of ${shared} km` },
    { name: "Rider B", fare: fareB, bar: "bg-[#7588d8]", sum: `${onlyB} km alone + half of ${shared} km` },
  ];

  return (
    <div>
      <div className="relative mx-4 h-40">
        {segments.map((segment) => (
          <div
            key={segment.label}
            className="absolute top-8"
            style={{ left: percent(segment.start), width: percent(segment.km) }}
          >
            <p
              className={`h-6 whitespace-nowrap text-center text-sm font-semibold transition-opacity ${segment.text} ${
                segment.km < 2 ? "opacity-0" : ""
              }`}
            >
              {segment.label}
            </p>
            <div className={`mt-3 h-3 ${segment.bar}`} />
          </div>
        ))}

        {[0, TRIP_KM].map((km) => (
          <span
            key={km}
            className="absolute top-[74.5px] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            style={{ left: percent(km) }}
          />
        ))}

        {/* The thumbs are native range inputs, so the stops work by keyboard too. */}
        <input
          type="range"
          className="ta-stop"
          min={0}
          max={TRIP_KM}
          step={0.5}
          value={pickupB}
          aria-label="Rider B pickup"
          aria-valuetext={`${pickupB} kilometres into the trip`}
          onChange={(e) =>
            setPickupB(Math.max(0.5, Math.min(Number(e.target.value), dropA - MIN_SHARED_KM)))
          }
        />
        <input
          type="range"
          className="ta-stop"
          min={0}
          max={TRIP_KM}
          step={0.5}
          value={dropA}
          aria-label="Rider A drop-off"
          aria-valuetext={`${dropA} kilometres into the trip`}
          onChange={(e) =>
            setDropA(
              Math.min(TRIP_KM - 0.5, Math.max(Number(e.target.value), pickupB + MIN_SHARED_KM))
            )
          }
        />

        <span className="absolute left-0 top-28 -ml-4 text-xs font-medium text-[#a9b4d6] sm:text-sm">Pickup A</span>
        <span className="absolute right-0 top-28 -mr-4 text-xs font-medium text-[#a9b4d6] sm:text-sm">Drop B</span>
        {/* Draggable stops sit on two rows so their names never collide. */}
        <span
          className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-sm font-semibold text-white"
          style={{ left: percent(pickupB) }}
        >
          Pickup B
        </span>
        <span
          className="absolute top-[136px] -translate-x-1/2 whitespace-nowrap text-sm font-semibold text-white"
          style={{ left: percent(dropA) }}
        >
          Drop A
        </span>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {riders.map((rider) => (
          <div key={rider.name}>
            <div className="flex items-baseline justify-between">
              <h3 className="ta-display text-2xl">{rider.name}</h3>
              <p className="ta-display text-4xl tabular-nums">{rupees(rider.fare)}</p>
            </div>
            <div className="relative mt-3 h-3 rounded-full bg-[#18244f]">
              <motion.div
                className={`h-full origin-left rounded-full ${rider.bar}`}
                initial={false}
                animate={{ width: `${(rider.fare / (TRIP_KM * RATE)) * 100}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              />
              <span className="absolute -top-1 left-1/2 h-5 w-0.5 bg-white" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm text-[#a9b4d6]">{rider.sum}</p>
          </div>
        ))}
      </div>

      <p aria-live="polite" className="mt-8 max-w-2xl text-lg text-white">
        {gap === 0
          ? `Both riders used the same distance, so each pays ${rupees(equal)}.`
          : `An equal split would charge both ${rupees(equal)}, and Rider ${fareA < fareB ? "A" : "B"} would overpay by ₹${gap}.`}
      </p>
      <p className="mt-2 text-sm text-[#a9b4d6]">
        Example trip of {TRIP_KM} km at ₹{RATE} per km. The white tick marks an equal split.
      </p>
    </div>
  );
}
