"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

type Shot = { label: string; src: string; alt: string };

type Props = {
  url: string;
  /** What the link bar says. The host name when left out. */
  linkText?: string;
  shots: Shot[];
  phone?: Shot;
  /** Class names that carry the project's own look. */
  look: { tab: string; tabOn: string; frame: string; bar: string; phone: string };
};

/** Real captures of a project: switch between them, with a phone alongside if there is one. */
export default function LiveScreens({ url, linkText, shots, phone, look }: Props) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const shot = shots[active];

  return (
    <div ref={ref}>
      <div className="mb-6 flex flex-wrap gap-3">
        {shots.map((item, i) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-11 px-5 py-2 ${look.tab} ${i === active ? look.tabOn : ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className={phone ? "relative pb-20 md:pb-10 md:pr-24" : ""}>
        <div className={`overflow-hidden ${look.frame}`}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-11 items-center justify-between gap-3 px-4 py-2 ${look.bar}`}
          >
            <span className="truncate">{linkText ?? new URL(url).host}</span>
            <i className="fas fa-arrow-up-right-from-square text-sm" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <div className={`relative overflow-hidden ${phone ? "aspect-[1280/800]" : "aspect-video rounded-lg"}`}>
            <AnimatePresence initial={false}>
              <motion.div
                key={shot.src}
                className="absolute inset-0"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-30%", opacity: 0.4 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1152px) 1010px, 100vw"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {phone && <motion.div
          style={{ y: phoneY }}
          className={`absolute bottom-0 right-2 w-[27%] min-w-24 max-w-52 overflow-hidden md:right-0 ${look.phone}`}
        >
          <Image src={phone.src} alt={phone.alt} width={488} height={1055} sizes="208px" className="block w-full" />
        </motion.div>}
      </div>
    </div>
  );
}
