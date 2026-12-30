"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EVENTS = [
  { name: "F1 Sim Racing", size: "Solo", colour: "#8ec5ff" },
  { name: "Crime Scene Investigation", size: "Team of 4", colour: "#ffd600" },
  { name: "Robo Soccer", size: "Solo", colour: "#ffb199" },
];

type Step = "choose" | "paying" | "done";

const BUTTON: Record<Step, string> = {
  choose: "Pay and register",
  paying: "Checking payment",
  done: "Start again",
};

export default function TicketDemo() {
  const [event, setEvent] = useState(0);
  const [step, setStep] = useState<Step>("choose");
  const chosen = EVENTS[event];

  useEffect(() => {
    if (step !== "paying") return;
    const timer = setTimeout(() => setStep("done"), 1200);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
      <div>
        <fieldset disabled={step === "paying"}>
          <legend className="mb-4 text-xl">Choose an event</legend>
          <div className="space-y-4">
            {EVENTS.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={i === event}
                onClick={() => {
                  setEvent(i);
                  setStep("choose");
                }}
                className={`flex min-h-14 w-full items-center justify-between gap-4 border-4 border-black px-4 py-3 text-left text-lg transition-[translate,box-shadow,background-color] duration-150 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#2b7fff] ${
                  i === event ? "translate-x-2 bg-[#ffd600] shadow-[6px_6px_0_#000]" : "bg-white hover:bg-[#fff3b0]"
                }`}
              >
                <span>{item.name}</span>
                <span className="shrink-0">{item.size}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          disabled={step === "paying"}
          onClick={() => setStep(step === "choose" ? "paying" : "choose")}
          className="comic-title mt-8 min-h-14 w-full border-4 border-black bg-black px-6 pb-2 text-xl leading-none text-white transition-colors hover:bg-[#e01e26] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b7fff] disabled:bg-[#555] sm:w-auto"
        >
          {BUTTON[step]}
        </button>
      </div>

      <div aria-live="polite" className="relative mx-auto w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={event}
            initial={{ y: -40, rotate: -8, opacity: 0 }}
            animate={{ y: 0, rotate: 2, opacity: 1 }}
            exit={{ y: 40, rotate: 8, opacity: 0, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="border-4 border-black shadow-[10px_10px_0_#000]"
            style={{ backgroundColor: chosen.colour }}
          >
            <div className="p-6">
              <p className="text-lg">Aurum, Pratishtha</p>
              <p className="comic-title mt-2 min-h-[2.1em] text-4xl leading-[0.95] md:text-5xl">{chosen.name}</p>
            </div>
            <div className="relative border-t-4 border-dashed border-black bg-white p-6">
              <dl className="grid grid-cols-2 gap-4 text-lg">
                <div>
                  <dt>Entry</dt>
                  <dd className="text-xl">{chosen.size}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd className="text-xl">
                    {step === "done" ? "Registered" : step === "paying" ? "Checking" : "Not paid"}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 h-4 border-4 border-black" aria-hidden="true">
                <motion.div
                  className="h-full origin-left bg-[#1f7a3d]"
                  initial={false}
                  animate={{ scaleX: step === "choose" ? 0 : 1 }}
                  transition={{ duration: step === "paying" ? 1.1 : 0.2 }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {step === "done" && (
            <motion.p
              aria-hidden="true"
              className="comic-title pointer-events-none absolute -right-2 top-[36%] border-[6px] border-[#e01e26] bg-white px-4 pb-1 text-3xl leading-none text-[#e01e26] md:-right-8 md:text-5xl"
              initial={{ scale: 3, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
            >
              You&apos;re in!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
