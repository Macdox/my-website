"use client";

import { MotionConfig, motion } from "framer-motion";
import LiveScreens from "@/components/project-page/LiveScreens";
import { TransitionLink } from "@/components/RouteTransition";
import FestPicker from "./FestPicker";
import RoleSwitch from "./RoleSwitch";
import TicketDemo from "./TicketDemo";
import WallHero from "./WallHero";

const SITE = "https://pratishtha.sakec.ac.in/";

const STACK = [
  { name: "Next.js", job: "Pages and the comic interface" },
  { name: "Node.js and Express", job: "REST APIs for events, users and payments" },
  { name: "MongoDB", job: "Events, accounts and registrations" },
];

const pop = {
  initial: { opacity: 0, y: 40, rotate: -2 },
  whileInView: { opacity: 1, y: 0, rotate: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { type: "spring" as const, stiffness: 220, damping: 18 },
};

const wrap = "mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28";

function Heading({ children, intro }: { children: string; intro?: string }) {
  return (
    <motion.div {...pop} className="mb-10 md:mb-14">
      <h2 className="comic-title w-fit max-w-full border-4 border-black bg-white px-5 pb-2 text-3xl leading-none text-black shadow-[8px_8px_0_#000] sm:text-4xl md:px-7 md:pb-3 md:text-6xl">
        {children}
      </h2>
      {intro && <p className="mt-8 max-w-xl text-lg md:text-xl">{intro}</p>}
    </motion.div>
  );
}

function LiveLink({ children, className = "" }: { children: string; className?: string }) {
  return (
    <a
      href={SITE}
      target="_blank"
      rel="noopener noreferrer"
      className={`comic-title inline-flex min-h-12 items-center gap-3 border-4 border-black bg-[#e01e26] px-6 pb-2 text-xl leading-none text-white shadow-[6px_6px_0_#000] transition-[translate,box-shadow] duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#000] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black md:text-2xl ${className}`}
    >
      {children}
      <i className="fas fa-arrow-up-right-from-square text-base" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function PratishthaPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="comic overflow-clip bg-[#fffdf5] text-black">
        <header className="flex border-b-4 border-black bg-white">
          <TransitionLink
            href="/#projectsection"
            label="My Projects"
            theme="comic"
            className="comic-title group -ml-3 flex min-h-14 -skew-x-12 items-center border-r-4 border-black bg-[#ffd600] pb-1 pl-9 pr-6 text-lg focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-black md:text-xl"
          >
            <span className="flex skew-x-12 items-center gap-3">
              <i
                className="fas fa-arrow-left text-base transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              All projects
            </span>
          </TransitionLink>
          <div
            aria-hidden="true"
            className="ml-1.5 -mr-3 flex-1 -skew-x-12 border-l-4 border-black bg-gradient-to-r from-[#9810fa] to-[#2b7fff]"
          />
        </header>

        <WallHero />

        <section className="comic-dots">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-14 md:pb-28">
            <motion.h1
              initial={{ y: 60, opacity: 0, rotate: -4 }}
              animate={{ y: 0, opacity: 1, rotate: -2 }}
              transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
              className="comic-title relative z-10 -mt-10 w-fit border-4 border-black bg-[#ffd600] px-5 pb-3 text-[clamp(2.6rem,10.5vw,6rem)] leading-[0.9] shadow-[10px_10px_0_#000] md:-mt-16 md:px-8 md:pb-4"
            >
              Pratishtha
            </motion.h1>
            <div>
              <p className="text-xl leading-snug md:text-2xl">
                The website for SAKEC&apos;s annual technical and cultural festival. Students find
                events, register and pay online, and organisers run it all from an admin panel.
              </p>
              <div className="mt-7">
                <LiveLink>Visit the live site</LiveLink>
              </div>
            </div>
          </div>
        </section>

        <FestPicker />

        <section className={wrap}>
          <Heading intro="Pick an event and walk through a registration. This is a demo, so nothing is booked or paid.">
            Get a ticket
          </Heading>
          <TicketDemo />
        </section>

        <section className="border-y-4 border-black bg-[#ff4500]">
          <div className={wrap}>
            <Heading>Who can do what</Heading>
            <RoleSwitch />
          </div>
        </section>

        <section className={wrap}>
          <Heading>Inside the live site</Heading>
          <LiveScreens
            url={SITE}
            shots={[
              { label: "Home", src: "/pratishtha/home.webp", alt: "Pratishtha home page with a graffiti wall and the festival logo" },
              { label: "Announcements", src: "/pratishtha/news.webp", alt: "Fest announcements page with filters for each festival" },
              { label: "Contact", src: "/pratishtha/contact.webp", alt: "Contact form beside a short introduction to the festival" },
            ]}
            phone={{ label: "Phone", src: "/pratishtha/phone.webp", alt: "The Pratishtha home page on a phone" }}
            look={{
              tab: "border-4 border-black bg-white text-lg transition-colors hover:bg-[#ffe066] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#2b7fff]",
              tabOn: "!bg-[#ffd600] shadow-[4px_4px_0_#000]",
              frame: "border-4 border-black bg-white shadow-[10px_10px_0_#000]",
              bar: "border-b-4 border-black bg-white text-lg hover:bg-[#ffe066]",
              phone: "rotate-3 border-4 border-black shadow-[8px_8px_0_#000]",
            }}
          />
        </section>

        <section className="comic-dots border-t-4 border-black bg-[#ffe066]">
          <div className={wrap}>
            <Heading>Built with</Heading>
            <dl>
              {STACK.map((item, i) => (
                <motion.div
                  key={item.name}
                  {...pop}
                  transition={{ ...pop.transition, delay: i * 0.08 }}
                  className="grid gap-1 border-t-4 border-black py-5 last:border-b-4 md:grid-cols-2 md:items-center"
                >
                  <dt className="comic-title text-2xl leading-none md:text-4xl">{item.name}</dt>
                  <dd className="text-lg md:text-xl">{item.job}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </section>

        <section className="relative overflow-hidden border-t-4 border-black bg-[#17325c] text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-6 md:flex-row md:items-center md:justify-between md:py-28">
            <motion.h2 {...pop} className="comic-title text-5xl leading-[0.95] md:text-7xl">
              See it for real
            </motion.h2>
            <LiveLink className="md:!text-3xl">Open Pratishtha</LiveLink>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
