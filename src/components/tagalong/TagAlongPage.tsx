"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { TransitionLink } from "@/components/RouteTransition";
import AppTabs from "./AppTabs";
import FareSplitter from "./FareSplitter";
import HeroMap from "./HeroMap";
import Journey from "./Journey";
import MatchChecker from "./MatchChecker";
import ProofCheck from "./ProofCheck";
import RideWalkthrough from "./RideWalkthrough";
import StackMap from "./StackMap";

const GAPS = [
  {
    title: "Separate bookings",
    text: "Passengers travelling along the same corridors often book separate autos and cabs.",
  },
  {
    title: "Missed constraints",
    text: "Pooling can overlook stop order, detour limits and rider preferences.",
  },
  {
    title: "Unfair splits",
    text: "Equal fare splits may not reflect the route each rider uses.",
  },
];

const AUDIENCE = [
  { who: "Riders", what: "Intra-city commuters, students and everyday riders." },
  { who: "Drivers", what: "Clearer consolidated requests and a multi-stop sequence." },
  { who: "Seats", what: "Potential passenger savings and better seat utilisation." },
];

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function Heading({ children, intro }: { children: string; intro?: string }) {
  return (
    <motion.div {...reveal} className="mb-12 max-w-3xl md:mb-16">
      <h2 className="ta-display text-4xl leading-[0.95] md:text-6xl">{children}</h2>
      {intro && <p className="mt-5 max-w-xl text-lg text-[#c3cce8]">{intro}</p>}
    </motion.div>
  );
}

const section = "mx-auto max-w-6xl px-6 py-20 md:py-28";

export default function TagAlongPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="tagalong relative overflow-hidden bg-[#0b1433] text-white">
        <header className="absolute inset-x-0 top-0 z-20 flex items-center px-6 py-6 lg:px-16">
          <TransitionLink
            href="/#projectsection"
            label="My Projects"
            className="group flex items-center gap-3 rounded-md bg-[#0b1433] py-2 pr-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b6ff3c]"
          >
            <i
              className="fas fa-arrow-left text-[#b6ff3c] transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            All projects
          </TransitionLink>
        </header>

        <section className="grid min-h-svh lg:grid-cols-[48fr_52fr]">
          <div className="flex flex-col justify-center px-6 pb-12 pt-28 lg:px-16">
            <p className="flex items-center gap-3 font-semibold text-[#b6ff3c]">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="absolute h-full w-full rounded-full bg-[#b6ff3c] motion-safe:animate-ping" />
                <span className="h-3 w-3 rounded-full bg-[#b6ff3c]" />
              </span>
              Build in progress
            </p>
            <h1 className="ta-display mt-6 text-[clamp(4rem,9vw,8.5rem)] leading-[0.85]">
              TagAlong
            </h1>
            <p className="ta-display mt-6 text-2xl md:text-4xl">
              <span className="whitespace-nowrap">Preference-aware</span> ride pooling
            </p>
            <motion.p
              drag
              dragSnapToOrigin
              dragElastic={0.5}
              initial={{ rotate: -14, scale: 0.7 }}
              animate={{ rotate: -3, scale: 1 }}
              whileHover={{ rotate: 2, scale: 1.04 }}
              whileDrag={{ rotate: 6, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
              className="mt-9 w-fit cursor-grab select-none rounded-lg bg-[#b6ff3c] px-8 py-4 text-lg font-semibold text-[#0b1433] active:cursor-grabbing md:text-xl"
            >
              Smarter pooling. Fairer fares.
            </motion.p>
            <p className="mt-10 max-w-md text-[#a9b4d6]">
              Being built by team Code Cartel for Goa Buildathon 2027. There is no live version yet,
              so this page walks through how it will work.
            </p>
          </div>
          <div className="h-[60svh] lg:h-auto">
            <HeroMap />
          </div>
        </section>

        <section className={`${section} grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]`}>
          <div>
            <Heading>Shared routes still mean separate rides</Heading>
            <dl>
              {GAPS.map((gap, i) => (
                <motion.div
                  key={gap.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: i * 0.1 }}
                  className="grid gap-2 border-t border-[#3a4a86] py-5 sm:grid-cols-[13rem_1fr]"
                >
                  <dt className="ta-display text-xl">{gap.title}</dt>
                  <dd className="text-[#c3cce8]">{gap.text}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
          {/* The wrapper is observed, because a fully clipped element never counts as in view. */}
          <motion.div
            className="relative aspect-[4/5]"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div
              className="absolute inset-0"
              variants={{
                hidden: { clipPath: "inset(0 0 100% 0 round 12px)" },
                shown: { clipPath: "inset(0 0 0% 0 round 12px)" },
              }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <Image
                src="/tagalong/street.webp"
                alt="Auto-rickshaws on a busy market street"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-bottom"
              />
            </motion.div>
          </motion.div>
        </section>

        <section className={section}>
          <Heading>Four steps from request to driver offer</Heading>
          <Journey />
        </section>

        <section className={section}>
          <Heading intro="Change any rule and see whether the pool survives.">
            Every match must pass four rules
          </Heading>
          <MatchChecker />
        </section>

        <section className={section}>
          <Heading intro="Drag Pickup B and Drop A along the route to see who pays for what.">
            Fares follow the segments each rider uses
          </Heading>
          <FareSplitter />
        </section>

        <section className="bg-[#b6ff3c] text-[#0b1433]">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <motion.h2 {...reveal} className="ta-display text-4xl leading-[0.95] md:text-6xl">
              Trust you can check, data that stays private
            </motion.h2>
            <motion.div {...reveal} className="space-y-5 self-end text-lg">
              <p>
                Drivers are checked off-chain by an authorised process, and only the result is
                recorded as an attestation. Key ride events are committed as tamper-evident hashes.
              </p>
              <p>
                Documents, phone numbers, addresses and full ride records never go on-chain. The
                chain shows whether a record changed. It does not prove who someone is.
              </p>
            </motion.div>
            <motion.div {...reveal} className="md:col-span-2">
              <ProofCheck />
            </motion.div>
          </div>
        </section>

        <section className={section}>
          <Heading intro="Passengers, drivers and admins each get their own app. These are the planned features.">
            Three apps, one shared ride
          </Heading>
          <AppTabs />
        </section>

        <section className={section}>
          <Heading intro="Pick a part to see what it runs on and what it connects to.">
            Technology stack, end to end
          </Heading>
          <StackMap />
        </section>

        <section className={section}>
          <Heading intro="Move through the stages to see what each person sees and what the system does.">
            Follow one ride from request to record
          </Heading>
          <RideWalkthrough />
        </section>

        <section className={section}>
          <Heading>Who it serves, and what a pilot must test</Heading>
          <dl>
            {AUDIENCE.map((item) => (
              <motion.div
                key={item.who}
                {...reveal}
                className="grid gap-1 border-t border-[#3a4a86] py-5 sm:grid-cols-[13rem_1fr]"
              >
                <dt className="ta-display text-xl text-[#b6ff3c]">{item.who}</dt>
                <dd className="text-lg">{item.what}</dd>
              </motion.div>
            ))}
          </dl>
          <p className="mt-6 max-w-2xl text-[#a9b4d6]">
            Savings and seat-use gains are hypotheses to validate in a pilot, not measured outcomes.
          </p>
        </section>

        <footer className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pb-28">
          <motion.p {...reveal} className="ta-display text-[clamp(3rem,9vw,8rem)] leading-[0.88]">
            Smarter pooling.
            <br />
            Fairer fares.
          </motion.p>
          <TransitionLink
            href="/#projectsection"
            label="My Projects"
            className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#b6ff3c] px-7 py-4 text-lg font-semibold text-[#0b1433] transition-transform hover:-rotate-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <i className="fas fa-arrow-left" aria-hidden="true" />
            Back to all projects
          </TransitionLink>
        </footer>
      </main>
    </MotionConfig>
  );
}
