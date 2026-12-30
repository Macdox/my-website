"use client";

import "@fontsource/figtree/latin-400.css";
import "@fontsource/figtree/latin-500.css";
import "@fontsource/figtree/latin-700.css";
import { MotionConfig, motion } from "framer-motion";
import { TransitionLink } from "@/components/RouteTransition";
import HeadsetView from "./HeadsetView";
import Lungs from "./Lungs";
import PegTransfer from "./PegTransfer";

const STATUS = [
  { name: "Research, requirements and system design", state: "Done", fill: 4 },
  { name: "Anatomy module with part selection", state: "Prototype built", fill: 3 },
  { name: "Cutting simulator", state: "Early prototype", fill: 2 },
  { name: "Peg transfer module and training data", state: "Planned", fill: 0 },
  { name: "Deep learning assessment", state: "Proposed, experimental", fill: 0 },
];

const TOOLS = [
  { name: "Unity 6 and C#", job: "The application, its modules and their logic" },
  { name: "XR Interaction Toolkit", job: "Pointing, grabbing and moving in VR" },
  { name: "XR Device Simulator", job: "Testing with a keyboard and mouse when no headset is at hand" },
  { name: "Blender", job: "Preparing the 3D anatomical models" },
];

const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

const wrap = "mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28";
const heading = "vr-title text-3xl leading-[1.08] sm:text-4xl md:text-5xl";

export default function MediVersePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="vr overflow-clip bg-[#f9cfca] text-[#4a0d1a]">
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 md:pb-28">
          <header className="py-5">
            <TransitionLink
              href="/#projectsection"
              label="My Projects"
              theme="vr"
              className="group inline-flex min-h-11 items-center gap-3 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a0d1a]"
            >
              <i className="fas fa-arrow-left text-base transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              All projects
            </TransitionLink>
          </header>
          <div className="grid items-center gap-12 pt-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="vr-title text-[clamp(2.7rem,12vw,4.9rem)] leading-none">MediVerse</h1>
              <p className="mt-7 max-w-md text-xl font-medium leading-relaxed md:text-2xl md:leading-relaxed">
                A VR space for medical students to take anatomy apart and practise basic surgical
                skills as often as they like.
              </p>
              <p className="mt-6 max-w-md text-lg">
                In progress. My final-year project at SAKEC, built in Unity in a team of three.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <Lungs />
            </motion.div>
          </div>
        </section>

        <section className="bg-[#fff3ef]">
          <div className={`${wrap} grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-16`}>
            <motion.h2 {...rise} className={heading}>
              Flat diagrams, limited lab time
            </motion.h2>
            <motion.div {...rise} className="space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
              <p>
                Textbooks make it hard to see how organs sit together, and practice depends on labs,
                models and supervised sessions.
              </p>
              <p>
                MediVerse aims to put anatomy and skills practice in one place. It is meant to support
                teaching and clinical training, not replace them.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#4a0d1a] text-[#fff3ef]">
          <div className={wrap}>
            <motion.h2 {...rise} className={`${heading} mb-10 max-w-2xl`}>
              Inside the prototype
            </motion.h2>
            <HeadsetView />
          </div>
        </section>

        <section className={wrap}>
          <motion.div {...rise} className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
            <h2 className={heading}>Try the peg transfer</h2>
            <p className="text-lg md:text-xl">
              A standard laparoscopy exercise, and the next module planned. This is a flat sketch of
              it: move all six rings to the right. Drag a ring, or tap it and then a peg.
            </p>
          </motion.div>
          <PegTransfer />
          <p className="mt-6 max-w-2xl text-lg">
            Time, transfers and errors are what the VR version is planned to record. Whether deep
            learning can turn them into a fair assessment is still an open question.
          </p>
        </section>

        <section className="bg-[#fff3ef]">
          <div className={wrap}>
            <motion.h2 {...rise} className={`${heading} mb-4`}>
              Where it stands
            </motion.h2>
            <p className="mb-10 text-lg md:text-xl">
              As of December 2026. Tested in the simulator so far, with headset tests still to come.
            </p>
            <ul>
              {STATUS.map((item) => (
                <motion.li
                  key={item.name}
                  {...rise}
                  className="grid gap-3 border-t-2 border-[#f3b5ae] py-5 last:border-b-2 md:grid-cols-[1.5fr_1fr_10rem] md:items-center md:gap-8"
                >
                  <span className="text-xl font-bold">{item.name}</span>
                  <span className="text-lg">{item.state}</span>
                  <span className="block h-3 overflow-hidden rounded-full bg-[#f9cfca]" aria-hidden="true">
                    <motion.span
                      className="block h-full origin-left rounded-full bg-[#d7263d]"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: item.fill / 4 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#d7263d] text-white">
          <div className={wrap}>
            <motion.h2 {...rise} className={`${heading} mb-12`}>
              Built with
            </motion.h2>
            <dl className="grid gap-x-16 gap-y-9 md:grid-cols-2">
              {TOOLS.map((tool) => (
                <motion.div key={tool.name} {...rise}>
                  <dt className="text-2xl font-bold">{tool.name}</dt>
                  <dd className="mt-1 text-lg font-medium md:text-xl">{tool.job}</dd>
                </motion.div>
              ))}
            </dl>
            <TransitionLink
              href="/projects/kitchen-chaos"
              label="Kitchen Chaos"
              theme="kitchen"
              className="mt-16 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#fff3ef] px-7 text-lg font-bold text-[#4a0d1a] transition-colors hover:bg-[#f9cfca] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              See my other Unity project
              <i className="fas fa-arrow-right text-base" aria-hidden="true" />
            </TransitionLink>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
