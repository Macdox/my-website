"use client";

import "@fontsource/nunito/latin-600.css";
import "@fontsource/nunito/latin-700.css";
import "@fontsource/nunito/latin-800.css";
import { MotionConfig, motion } from "framer-motion";
import LiveScreens from "@/components/project-page/LiveScreens";
import { TransitionLink } from "@/components/RouteTransition";
import CookGame from "./CookGame";
import { FoodLayer } from "./food";

const POST =
  "https://www.linkedin.com/posts/tejas-najare_unity3d-gamedevelopment-indiedev-ugcPost-7444744458656587777-svaH/";

const LEARNED = [
  { name: "Interfaces", text: "Counters, stoves and cutting boards share the same way of being used.", layer: "bunTop" as const },
  { name: "Events", text: "Cooking, cutting and deliveries announce themselves, and the UI listens.", layer: "lettuce" as const },
  { name: "Singletons", text: "One shared manager keeps track of the game.", layer: "cheese" as const },
  { name: "Shaders and animation", text: "The look of the kitchen and the movement in it.", layer: "patty" as const },
  { name: "Unity and C#", text: "What everything sits on.", layer: "bun" as const },
];

const drop = {
  initial: { opacity: 0, y: -40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { type: "spring" as const, stiffness: 260, damping: 20 },
};

const wrap = "mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28";
const heading = "kitchen-title text-4xl leading-[1.02] sm:text-5xl md:text-6xl";

export default function KitchenPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="kitchen overflow-clip bg-[#f1eae5] text-[#3a1508]">
        <section className="kitchen-tiles">
          <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 md:pb-28">
            <header className="py-5">
              <TransitionLink
                href="/#projectsection"
                label="My Projects"
                theme="kitchen"
                className="group inline-flex min-h-11 items-center gap-3 rounded-xl bg-[#3a1508] px-4 text-lg font-extrabold text-white focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1f6fd1]"
              >
                <i className="fas fa-arrow-left text-base transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                All projects
              </TransitionLink>
            </header>
            <div className="grid gap-10 pt-6 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-14 lg:pt-10">
              <div>
                <motion.h1
                  initial={{ y: -80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                  className="kitchen-title text-[clamp(3.4rem,13vw,6.6rem)] leading-[0.92] text-[#c8170f]"
                >
                  Kitchen Chaos
                </motion.h1>
                <p className="mt-6 max-w-md bg-[#f1eae5] text-xl font-bold leading-snug">
                  A 3D cooking game in Unity: take orders, cook, chop and deliver. I started it while
                  learning from Code Monkey&apos;s course, and I&apos;m planning to come back and finish it.
                </p>
                <p className="mt-4 max-w-md bg-[#f1eae5] text-lg font-semibold">
                  This is a small browser version, using the real game&apos;s recipes and prices.
                </p>
              </div>
              <CookGame />
            </div>
          </div>
        </section>

        <section className="bg-[#ffc21a]">
          <div className={`${wrap} grid gap-8 md:grid-cols-2 md:items-center md:gap-16`}>
            <motion.h2 {...drop} className={heading}>
              The difficulty levels are my own
            </motion.h2>
            <motion.p {...drop} className="text-xl font-bold leading-relaxed md:text-2xl">
              They weren&apos;t in the course. Easy only asks for burgers. Medium mixes in cheeseburgers
              and salads, so you have to read each order before you start cooking.
            </motion.p>
          </div>
        </section>

        <section className={wrap}>
          <motion.h2 {...drop} className={`${heading} mb-10 md:mb-12`}>
            From the Unity build
          </motion.h2>
          <LiveScreens
            url={POST}
            linkText="Watch it on LinkedIn"
            shots={[
              { label: "Easy", src: "/kitchen-chaos/easy.webp", alt: "The player carrying lettuce in a kitchen, with two burger orders waiting" },
              { label: "Medium", src: "/kitchen-chaos/medium.webp", alt: "The player carrying a burger, with a burger and a cheeseburger on order" },
              { label: "Delivered", src: "/kitchen-chaos/delivered.webp", alt: "The money counter showing 25 after a correct delivery" },
            ]}
            look={{
              tab: "rounded-xl bg-[#c98648] text-lg font-extrabold transition-colors hover:bg-[#dc9c5e] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1f6fd1]",
              tabOn: "!bg-[#8a3413] text-white",
              frame: "rounded-2xl bg-[#8a3413] p-2 sm:p-3",
              bar: "mb-2 rounded-lg bg-[#3a1508] text-lg font-bold text-white hover:bg-[#54220f] sm:mb-3",
              phone: "",
            }}
          />
        </section>

        <section className="bg-[#8a3413] text-white">
          <div className={wrap}>
            <motion.h2 {...drop} className={`${heading} mb-12`}>
              What went into it
            </motion.h2>
            <ul className="space-y-5 md:space-y-3">
              {LEARNED.map((item, i) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, y: -90 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "80px 0px -40px" }}
                  transition={{ type: "spring", stiffness: 240, damping: 18, delay: (LEARNED.length - i) * 0.09 }}
                  className="grid grid-cols-[6rem_1fr] items-center gap-5 md:grid-cols-[17rem_1fr] md:gap-12"
                >
                  <FoodLayer food={item.layer} />
                  <div>
                    <h3 className="kitchen-title text-2xl leading-tight md:text-3xl">{item.name}</h3>
                    <p className="text-lg font-semibold md:text-xl">{item.text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kitchen-tiles">
          <div className={`${wrap} flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between`}>
            <motion.h2 {...drop} className={`${heading} max-w-2xl`}>
              Next up: features, improvements and polish
            </motion.h2>
            <TransitionLink
              href="/projects/mediverse"
              label="MediVerse"
              theme="vr"
              className="kitchen-title inline-flex min-h-14 shrink-0 items-center gap-3 rounded-xl bg-[#c8170f] px-7 text-xl text-white transition-colors hover:bg-[#a5120b] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#1f6fd1]"
            >
              See MediVerse
              <i className="fas fa-arrow-right text-base" aria-hidden="true" />
            </TransitionLink>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
