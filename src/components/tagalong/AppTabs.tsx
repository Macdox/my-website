"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const APPS = [
  {
    name: "Passenger",
    platform: "Mobile app for Android and iOS",
    summary: "Book alone or share, and always see your own fare.",
    features: [
      "Pick pickup and drop-off on a map",
      "Request an individual or pooled ride",
      "Set pooling preferences",
      "Compare estimated and allocated fare",
      "Follow pool and ride status live",
      "See driver information and ride history",
    ],
  },
  {
    name: "Driver",
    platform: "Mobile app for Android and iOS",
    summary: "One clear request for the whole pool, with every stop in order.",
    features: [
      "Add profile and vehicle details",
      "Submit verification information",
      "Go online or offline",
      "Accept or reject ride and pool requests",
      "Follow the pickup and drop-off sequence",
      "Share location and update ride status",
    ],
  },
  {
    name: "Admin",
    platform: "Web dashboard",
    summary: "A live view of every booking, pool and check.",
    features: [
      "Manage passengers and drivers",
      "Monitor verification status",
      "Manage bookings and watch pools",
      "Track rides, history and cancellations",
      "Review operational analytics",
      "Inspect ride-event proofs",
    ],
  },
];

export default function AppTabs() {
  const [active, setActive] = useState(0);
  const app = APPS[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div className="grid grid-cols-3 gap-2 self-start lg:grid-cols-1">
        {APPS.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`ta-display relative rounded-lg px-2 py-4 text-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-3xl lg:px-6 lg:text-left lg:text-5xl ${
              i === active ? "text-[#0b1433]" : "text-white hover:text-[#b6ff3c]"
            }`}
          >
            {i === active && (
              <motion.span
                layoutId="tagalong-app"
                className="absolute inset-0 rounded-lg bg-[#b6ff3c]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="min-h-[30rem] sm:min-h-80" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={app.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
          >
            <p className="font-semibold text-[#b6ff3c]">{app.platform}</p>
            <h3 className="ta-display mt-2 text-2xl md:text-4xl">{app.summary}</h3>
            <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
              {app.features.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.25 }}
                  className="border-t border-[#3a4a86] py-4 text-[#dbe1f5]"
                >
                  {feature}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
