"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const ROLES = [
  {
    title: "Full Stack Developer Intern",
    place: "Intucate, EdTech platform",
    dates: "June 2026 – Present",
    points: [
      "Built backend features with Django and REST APIs, and responsive React interfaces.",
      "Tested the Android apps and website to find bugs and ensure cross-browser compatibility.",
    ],
  },
  {
    title: "Freelance Web Developer",
    place: "Self-employed",
    dates: "May 2025 – Present",
    points: [
      "Built responsive, SEO-friendly websites and managed the full development lifecycle.",
      "Delivered clean UI/UX and mobile-first designs for clients.",
    ],
  },
];

const SKILLS = [
  { group: "Web and backend", items: ["React.js", "Node.js", "Express.js", "Django", "REST APIs"] },
  { group: "Game development", items: ["Unity", "C#", "3D Development", "VR", "Interactive Simulations"] },
  { group: "Languages", items: ["JavaScript", "Python", "C#", "C++"] },
  { group: "AI and ML", items: ["Deep Learning", "Object Detection", "OCR"] },
  { group: "Databases", items: ["MongoDB", "Redis"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "Postman"] },
  { group: "Learning now", items: ["TypeScript", "Go", "Cloud Fundamentals"] },
];

const EDUCATION = [
  {
    title: "B.Tech, Electronics and Telecommunication",
    detail: "Minor in AR/VR, University of Mumbai",
    dates: "2024 – Present",
  },
  {
    title: "Diploma in Computer Engineering",
    detail: "MIT Polytechnic, Pune",
    dates: "2021 – 2024",
  },
  { title: "Class 10", dates: "2020 – 2021" },
];

const ACHIEVEMENTS = [
  {
    title: "Google x Unity Bootcamp",
    detail: "Completed, with hands-on Unity game development and C#.",
  },
  {
    title: "Smart India Hackathon",
    detail: "Took part and built a prototype under time constraints.",
  },
];

const SPOKEN = [
  ["English", "Professional"],
  ["Hindi", "Fluent"],
  ["Marathi", "Fluent"],
  ["Japanese", "N5, learning"],
];

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const heading = "text-3xl md:text-4xl font-bold text-gray-900";

export default function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section
      id="experience"
      data-nav-theme="light"
      className="relative z-10 bg-[#F9F9F9] pt-28 pb-20 md:pb-28"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          {...reveal}
          className="text-4xl md:text-6xl font-bold text-center text-black mb-12 md:mb-20"
        >
          Experience
        </motion.h2>

        <ol ref={timelineRef} className="relative pl-8 md:pl-12 space-y-12 md:space-y-16">
          <li aria-hidden="true" className="absolute left-[7px] top-2 bottom-0 w-0.5 bg-gray-300 !m-0">
            <motion.span
              className="block h-full w-full origin-top bg-blue-500"
              style={{ scaleY: lineProgress }}
            />
          </li>
          {ROLES.map((role) => (
            <motion.li
              key={role.title}
              {...reveal}
              className="relative grid gap-3 md:grid-cols-[1fr_1.4fr] md:gap-10"
            >
              <motion.span
                aria-hidden="true"
                className="absolute -left-8 md:-left-12 top-1.5 h-4 w-4 rounded-full bg-blue-500 ring-4 ring-[#F9F9F9]"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 }}
              />
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">{role.title}</h3>
                <p className="mt-1 text-gray-700">{role.place}</p>
                <p className="mt-1 text-gray-600">{role.dates}</p>
              </div>
              <ul className="space-y-2 text-base md:text-lg text-gray-700 list-disc pl-5 marker:text-blue-500">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

        <motion.h2 {...reveal} className={`${heading} mt-20 md:mt-28 mb-6 md:mb-8`}>
          Skills
        </motion.h2>
        <dl>
          {SKILLS.map((skill) => (
            <motion.div
              key={skill.group}
              {...reveal}
              className="group grid gap-3 border-t border-gray-300 py-5 sm:grid-cols-[12rem_1fr] sm:items-center"
            >
              <dt className="font-bold text-gray-900 transition-transform duration-300 group-hover:translate-x-1.5">
                {skill.group}
              </dt>
              <dd className="flex flex-wrap gap-2 md:gap-3">
                {skill.items.map((item) => (
                  <motion.span
                    key={item}
                    className="cursor-default rounded-full border border-gray-300 bg-white px-4 py-2 text-sm md:text-base font-medium text-gray-800 transition-colors duration-200 group-hover:border-gray-900"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>

        <div className="mt-20 md:mt-28 grid gap-14 md:grid-cols-2 md:gap-16">
          <motion.div {...reveal}>
            <h2 className={`${heading} mb-6`}>Education</h2>
            <ul className="space-y-6">
              {EDUCATION.map((item) => (
                <li key={item.title}>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  {item.detail && <p className="text-gray-700">{item.detail}</p>}
                  <p className="text-gray-600">{item.dates}</p>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div {...reveal}>
            <h2 className={`${heading} mb-6`}>Achievements</h2>
            <ul className="space-y-6">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.title}>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-gray-700">{item.detail}</p>
                </li>
              ))}
            </ul>
            <h2 className={`${heading} mt-12 mb-6`}>Languages</h2>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              {SPOKEN.map(([language, level]) => (
                <div key={language}>
                  <dt className="font-bold text-gray-900">{language}</dt>
                  <dd className="text-gray-700">{level}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
