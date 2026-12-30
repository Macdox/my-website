"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const TREATMENTS = [
  { name: "ACL rehabilitation", text: "Rebuilds strength and movement after an ACL injury." },
  { name: "Acupuncture", text: "A traditional therapy offered for pain relief and wellness." },
  { name: "Consultation", text: "A personal assessment, followed by a treatment plan." },
  { name: "Cupping therapy", text: "Used for muscle relaxation and pain relief." },
  { name: "Dry needling", text: "Aimed at trigger points and tight muscles." },
  { name: "Electrotherapy", text: "Targeted electrical stimulation to support muscle recovery." },
  { name: "Kinesiology taping", text: "Elastic tape that supports a joint while it moves." },
  { name: "Manual therapy", text: "Hands-on techniques to improve mobility." },
];

export default function Treatments() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-b border-[#074264]/25">
      {TREATMENTS.map((item, i) => {
        const isOpen = i === open;
        return (
          <li key={item.name} className="border-t border-[#074264]/25">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046d5d]"
            >
              <span
                className={`text-2xl font-bold transition-[translate,color] duration-300 group-hover:translate-x-2 md:text-3xl ${
                  isOpen ? "text-[#046d5d]" : ""
                }`}
              >
                {item.name}
              </span>
              <motion.i
                aria-hidden="true"
                className="fas fa-plus text-lg text-[#046d5d]"
                animate={{ rotate: isOpen ? 45 : 0 }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="pb-5 text-xl font-medium">{item.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
