"use client";

import { useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const VIEWS = [
  {
    label: "Anatomy",
    src: "/mediverse/anatomy.webp",
    alt: "Two VR controllers pointing at a torso model, with an information panel about the brain",
    text: "Point at a part of the body and a panel explains what it does.",
  },
  {
    label: "Cutting simulator",
    src: "/mediverse/cutting.webp",
    alt: "A virtual medical room with a lung model being cut by an instrument",
    text: "An early prototype with a lung model, instruments and a virtual medical room.",
  },
];

/** Prototype captures seen through a headset. The picture moves with the mouse, as if you were looking around. */
export default function HeadsetView() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const x = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const view = VIEWS[active];

  const look = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width - 0.5) * -50);
    y.set(((event.clientY - box.top) / box.height - 0.5) * -30);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        {VIEWS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-12 rounded-full px-6 text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              i === active ? "bg-[#f9cfca] text-[#4a0d1a]" : "bg-[#731a2c] text-[#fff3ef] hover:bg-[#8d2539]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        onPointerMove={look}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        className="vr-lenses relative aspect-[4/3] overflow-hidden bg-black sm:aspect-[16/9]"
      >
        <motion.div className="absolute -inset-8" style={{ x, y }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={view.src}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image src={view.src} alt={view.alt} fill sizes="(min-width: 1152px) 1170px, 110vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <p className="mt-6 max-w-xl text-lg md:text-xl">{view.text}</p>
    </div>
  );
}
