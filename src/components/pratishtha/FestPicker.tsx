"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FESTS = [
  { name: "Aurum", kind: "Technical excellence", text: "Sim racing, robo soccer, VR and crime scene puzzles.", icon: "fa-gear", bg: "#ffd600", ink: "#000" },
  { name: "Olympus", kind: "Sports and fitness", text: "The sports side of the festival.", icon: "fa-trophy", bg: "#8ec5ff", ink: "#000" },
  { name: "Verve", kind: "Cultural events", text: "Performances and cultural showcases.", icon: "fa-music", bg: "#8b1fe0", ink: "#fff" },
  { name: "Marathon", kind: "Run for a cause", text: "The festival's charity run.", icon: "fa-person-running", bg: "#1f7a3d", ink: "#fff" },
];

/** Four festivals share one site, so four panels share one strip and the chosen one takes over. */
export default function FestPicker() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-label="The four festivals"
      className="flex h-[38rem] flex-col border-y-4 border-black bg-black md:h-[28rem] md:flex-row"
    >
      {FESTS.map((fest, i) => {
        const open = i === active;
        return (
          <motion.button
            key={fest.name}
            type="button"
            aria-expanded={open}
            onClick={() => setActive(i)}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
            onFocus={() => setActive(i)}
            animate={{ flexGrow: open ? 3 : 1 }}
            transition={{ type: "spring", stiffness: 210, damping: 26 }}
            className="group relative min-h-0 min-w-0 basis-0 overflow-hidden border-b-4 border-black text-left last:border-b-0 focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-current md:border-b-0 md:border-r-4 md:last:border-r-0"
            style={{ backgroundColor: fest.bg, color: fest.ink }}
          >
            <span className="comic-dots absolute inset-0" aria-hidden="true" />
            <motion.i
              aria-hidden="true"
              className={`fas ${fest.icon} absolute right-5 top-5 text-4xl md:right-8 md:top-8 md:text-8xl`}
              animate={{ rotate: open ? -10 : 0, scale: open ? 1 : 0.55, opacity: open ? 1 : 0.55 }}
              style={{ originX: 1, originY: 0 }}
            />
            <span className="absolute inset-x-0 bottom-0 block p-5 md:p-4 lg:p-6">
              <span
                className={`comic-title block text-3xl leading-none transition-[font-size] duration-300 ${
                  open ? "md:text-5xl" : "md:text-[clamp(1.05rem,2vw,2.2rem)]"
                }`}
              >
                {fest.name}
              </span>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.span
                    className="block overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="block w-[calc(100vw-2.5rem)] pt-1 text-xl md:w-[24rem] md:text-2xl">{fest.kind}</span>
                    <span className="block w-[calc(100vw-2.5rem)] pt-1 text-lg md:w-[24rem]">{fest.text}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </motion.button>
        );
      })}
    </section>
  );
}
