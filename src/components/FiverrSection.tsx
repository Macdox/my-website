"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Fiverr share link. The button is hidden if this is empty.
const FIVERR_URL: string = "https://www.fiverr.com/s/gvxDKdv";

const SERVICES = [
  {
    name: "A website",
    icon: "fa-laptop-code",
    text: "Responsive, mobile-first sites in React and Next.js, with clean UI and SEO in mind.",
    need: "a website",
  },
  {
    name: "A backend or API",
    icon: "fa-server",
    text: "REST APIs, accounts and databases with Node.js, Express or Django.",
    need: "a backend or API",
  },
  {
    name: "A Unity game",
    icon: "fa-gamepad",
    text: "Gameplay systems, UI and interactions in Unity and C#.",
    need: "a Unity game",
  },
  {
    name: "A VR experience",
    icon: "fa-vr-cardboard",
    text: "Interactive VR prototypes and simulations built in Unity.",
    need: "a VR experience",
  },
];

const TIMES = [
  { label: "Soon", text: "I'd like to start as soon as possible." },
  { label: "This month", text: "I'd like it done within a month." },
  { label: "No rush", text: "There's no rush on timing." },
];

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const ring = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function FiverrSection() {
  const [active, setActive] = useState(0);
  const [time, setTime] = useState(1);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  const message = `Hi Tejas, I saw your portfolio and I need help with ${SERVICES[active].need}. ${TIMES[time].text} Can we talk about the details?`;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <section
      id="fiverr"
      data-nav-theme="dark"
      className="relative z-10 overflow-hidden bg-[#00331c] pt-28 pb-20 text-white md:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...reveal} className="mb-10 md:mb-14">
          <h2 className="text-4xl font-bold md:text-6xl">
            Hire me on Fiverr<span className="text-[#1dbf73]">.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-[#c5e8d5] md:text-xl">
            Pick what you need and I&apos;ll write the first message for you.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <motion.div {...reveal} role="group" aria-label="What you need" className="space-y-2">
            {SERVICES.map((service, i) => {
              const open = i === active;
              return (
                <button
                  key={service.name}
                  type="button"
                  aria-pressed={open}
                  onClick={() => setActive(i)}
                  className={`relative flex w-full items-start gap-4 rounded-xl p-4 text-left sm:gap-5 sm:p-5 ${ring}`}
                >
                  {open && (
                    <motion.span
                      layoutId="fiverr-service"
                      className="absolute inset-0 bg-[#1dbf73]"
                      style={{ borderRadius: 12 }}
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <i
                    aria-hidden="true"
                    className={`fas ${service.icon} relative mt-1 w-8 shrink-0 text-center text-2xl transition-colors ${
                      open ? "text-[#00210f]" : "text-[#1dbf73]"
                    }`}
                  />
                  <span className={`relative transition-colors ${open ? "text-[#00210f]" : ""}`}>
                    <span className="block text-xl font-bold md:text-2xl">{service.name}</span>
                    <span className={`mt-1 block text-base md:text-lg ${open ? "" : "text-[#c5e8d5]"}`}>
                      {service.text}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>

          <motion.div {...reveal} className="lg:pt-5">
            <p id="fiverr-time" className="text-lg font-bold">
              When do you need it?
            </p>
            <div role="group" aria-labelledby="fiverr-time" className="mt-3 flex flex-wrap gap-2">
              {TIMES.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={i === time}
                  onClick={() => setTime(i)}
                  className={`min-h-11 rounded-full px-5 font-medium transition-colors ${ring} ${
                    i === time ? "bg-white text-[#00210f]" : "bg-[#0b5232] hover:bg-[#136a43]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-8 min-h-44 rounded-2xl rounded-bl-none bg-white p-6 text-lg leading-relaxed text-[#00210f] sm:min-h-40">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                >
                  {message}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <motion.button
                type="button"
                onClick={copy}
                whileTap={{ scale: 0.95 }}
                className={`min-h-12 rounded-lg px-6 font-semibold transition-colors ${ring} ${
                  FIVERR_URL ? "bg-[#0b5232] hover:bg-[#136a43]" : "bg-[#1dbf73] text-[#00210f] hover:bg-[#3fd98f]"
                }`}
              >
                {copied === "yes" ? "Copied" : "Copy message"}
              </motion.button>
              {FIVERR_URL && (
                <motion.a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.95 }}
                  className={`inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#1dbf73] px-6 font-semibold text-[#00210f] transition-colors hover:bg-[#3fd98f] ${ring}`}
                >
                  Open my Fiverr
                  <i className="fas fa-arrow-up-right-from-square text-sm" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </motion.a>
              )}
            </div>
            <p role="status" className="mt-3 min-h-6 text-[#c5e8d5]">
              {copied === "yes" && "Paste it into a Fiverr message."}
              {copied === "failed" && "Couldn't copy. Select the text above instead."}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
