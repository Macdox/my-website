"use client";

import { MotionConfig, motion } from "framer-motion";
import LiveScreens from "@/components/project-page/LiveScreens";
import { TransitionLink } from "@/components/RouteTransition";
import BookingDemo from "./BookingDemo";
import KneeBend from "./KneeBend";
import Treatments from "./Treatments";

const SITE = "https://physiocuro.com/";

const PLACES = [
  { town: "Dombivli", state: "Maharashtra", clinic: "PhysioCuro Physiotherapy & Rehabilitation Center" },
  { town: "Karwar", state: "Karnataka", clinic: "Pain Clinic Physiotherapy and Rehabilitation Center" },
  { town: "Majali", state: "Karnataka", clinic: "Spine Clinic Physiotherapy, Neuro Development Center" },
];

const rise = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const wrap = "mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28";
const heading = "text-4xl font-bold leading-none sm:text-5xl md:text-6xl";

function LiveLink({ children, className }: { children: string; className: string }) {
  return (
    <a
      href={SITE}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-xl font-bold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}
    >
      {children}
      <i
        className="fas fa-arrow-up-right-from-square text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function PhysioCuroPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="physio overflow-clip bg-white text-[#074264]">
        <section className="bg-[#074264] text-white">
          <div className="mx-auto flex min-h-svh max-w-6xl flex-col px-5 sm:px-6">
            <header className="py-5">
              <TransitionLink
                href="/#projectsection"
                label="My Projects"
                theme="physio"
                className="group inline-flex min-h-11 items-center gap-3 text-xl font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <i
                  className="fas fa-arrow-left text-base text-[#4db6ac] transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                All projects
              </TransitionLink>
            </header>
            <div className="grid flex-1 items-center gap-12 pb-16 pt-6 md:grid-cols-2 md:gap-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="text-[clamp(3.6rem,8.4vw,7rem)] font-bold leading-[0.85]">
                  Physio<span className="text-[#4db6ac]">Curo</span>
                </h1>
                <p className="mt-6 max-w-md text-2xl font-medium leading-snug">
                  A website for a physiotherapy clinic in Dombivli East, where patients can look up
                  a treatment and book an appointment.
                </p>
                <LiveLink className="mt-8 bg-[#4db6ac] text-[#062f47] hover:bg-white">
                  Visit the live site
                </LiveLink>
              </motion.div>
              <KneeBend />
            </div>
          </div>
        </section>

        <section className={`${wrap} grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16`}>
          <motion.div {...rise} className="md:sticky md:top-20 md:self-start">
            <h2 className={heading}>Eight treatments, in plain words</h2>
            <p className="mt-6 max-w-md text-xl font-medium">
              Each one has its own card and short explanation on the site, so patients can find what
              they need before they visit.
            </p>
          </motion.div>
          <motion.div {...rise}>
            <Treatments />
          </motion.div>
        </section>

        <section className="bg-[#046d5d] text-white">
          <div className={`${wrap} grid items-center gap-12 md:grid-cols-2 md:gap-16`}>
            <motion.div {...rise}>
              <h2 className={heading}>Booking takes three fields</h2>
              <p className="mt-6 max-w-md text-xl font-medium">
                Name, email and phone number. The clinic takes it from there. The form here is a
                demo and sends nothing.
              </p>
            </motion.div>
            <motion.div {...rise}>
              <BookingDemo />
            </motion.div>
          </div>
        </section>

        <section className={wrap}>
          <motion.h2 {...rise} className={`${heading} mb-10 md:mb-12`}>
            Inside the live site
          </motion.h2>
          <LiveScreens
            url={SITE}
            shots={[
              { label: "Treatments", src: "/physiocuro/treatments.webp", alt: "Conditions We Treat page with a card for each therapy" },
              { label: "Booking", src: "/physiocuro/booking.webp", alt: "Contact page with the appointment booking form" },
              { label: "Home", src: "/physiocuro/home.webp", alt: "PhysioCuro home page with a Book Appointment button" },
            ]}
            phone={{ label: "Phone", src: "/physiocuro/phone.webp", alt: "The treatments page on a phone, with cards to swipe through" }}
            look={{
              tab: "rounded-full border-2 border-[#074264] text-lg font-bold transition-colors hover:bg-[#dffdfa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#046d5d]",
              tabOn: "!bg-[#074264] text-white",
              frame: "rounded-2xl border-2 border-[#074264] bg-white",
              bar: "border-b-2 border-[#074264] bg-[#dffdfa] text-lg font-bold hover:bg-[#bff3ed]",
              phone: "rounded-2xl border-4 border-[#074264] bg-white",
            }}
          />
        </section>

        <section className="bg-[#efefef]">
          <div className={wrap}>
            <motion.h2 {...rise} className={`${heading} mb-12`}>
              Three places to find them
            </motion.h2>
            <ol className="relative grid gap-10 pl-9 md:grid-cols-3 md:gap-8 md:pl-0 md:pt-10">
              {/* The line runs down on phones and across from md */}
              <motion.li
                aria-hidden="true"
                className="absolute bottom-0 left-[7px] top-2 w-0.5 origin-top bg-[#4db6ac] md:hidden"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              <motion.li
                aria-hidden="true"
                className="absolute left-0 right-0 top-[7px] hidden h-0.5 origin-left bg-[#4db6ac] md:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              {PLACES.map((place, i) => (
                <motion.li key={place.town} {...rise} transition={{ ...rise.transition, delay: i * 0.15 }} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-9 top-2 h-4 w-4 rounded-full bg-[#046d5d] md:-top-10 md:left-0"
                  />
                  <h3 className="text-3xl font-bold leading-none">{place.town}</h3>
                  <p className="mt-1 text-xl font-medium">{place.state}</p>
                  <p className="mt-3 max-w-xs text-lg font-medium">{place.clinic}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#074264] text-white">
          <div className={wrap}>
            <motion.div {...rise} className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className={heading}>See it for real</h2>
                <p className="mt-4 text-xl font-medium">Built with React, Tailwind CSS and API integration.</p>
              </div>
              <LiveLink className="bg-white text-[#074264] hover:bg-[#4db6ac]">Open PhysioCuro</LiveLink>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
