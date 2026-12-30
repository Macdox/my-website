"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from "react";
import Link from "next/link";
// Imported here so the overlay can use them before a project page has loaded.
import "@fontsource/luckiest-guy/latin-400.css";
import "@fontsource/comic-neue/latin-700.css";
import "@fontsource/rajdhani/latin-500.css";
import "@fontsource/rajdhani/latin-700.css";
import "@fontsource/unbounded/latin-700.css";
import "@fontsource/titan-one/latin-400.css";
import { usePathname, useRouter } from "next/navigation";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { FoodLayer } from "./kitchen/food";
import { starPoints } from "./project-page/star";

type Origin = { x: number; y: number };
type Theme = "route" | "comic" | "physio" | "vr" | "kitchen";
type Navigate = (href: string, label: string, origin: Origin, theme: Theme) => void;

const BACKGROUND: Record<Theme, string> = {
  route: "#0b1433",
  comic: "#ffd600",
  physio: "#074264",
  vr: "#4a0d1a",
  kitchen: "#8a3413",
};

const TransitionContext = createContext<Navigate | null>(null);

const ROUTE = "M-60 470 L90 400 L190 430 L290 300 L390 325 L500 300";
const STOPS = [
  [90, 400],
  [190, 430],
  [290, 300],
  [390, 325],
];
const EASE = [0.76, 0, 0.24, 1] as const;

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

function RouteScene({ label }: { label: string }) {
  return (
    <>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#25346b" strokeWidth="1.5">
          <path d="M-100 180 L420 60 L1100 210M-100 420 L300 300 L1100 470M180 -100 L330 400 L280 700M620 -100 L560 330 L700 700M880 -100 L820 300 L930 700" />
        </g>
        <motion.path
          d={ROUTE}
          stroke="#b6ff3c"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease: "easeInOut" }}
        />
        {STOPS.map(([cx, cy], i) => (
          <motion.circle
            key={cx}
            cx={cx}
            cy={cy}
            fill="#ffffff"
            initial={{ r: 0 }}
            animate={{ r: 7 }}
            transition={{ delay: 0.5 + i * 0.13, duration: 0.25 }}
          />
        ))}
        <motion.g
          initial={{ y: -70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.95, type: "spring", stiffness: 420, damping: 20 }}
        >
          <path
            d="M500 300 C486 276 474 264 474 246 A26 26 0 1 1 526 246 C526 264 514 276 500 300Z"
            fill="#b6ff3c"
          />
          <circle cx="500" cy="246" r="10" fill="#0b1433" />
        </motion.g>
      </svg>
      <motion.p
        className="absolute inset-x-0 top-[58%] text-center text-4xl font-bold tracking-tight text-white md:text-6xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.45, ease: "easeOut" }}
      >
        {label}
      </motion.p>
    </>
  );
}

const RAYS = Array.from({ length: 14 }, (_, i) => {
  const point = (turn: number) => {
    const angle = (turn / 28) * Math.PI * 2;
    return `${(Math.cos(angle) * 1200).toFixed(1)} ${(Math.sin(angle) * 1200).toFixed(1)}`;
  };
  return `M0 0 L${point(i * 2)} L${point(i * 2 + 1)}Z`;
}).join("");

function ComicScene({ label }: { label: string }) {
  return (
    <>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="-500 -300 1000 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d={RAYS}
          fill="#ff4500"
          initial={{ rotate: -25 }}
          animate={{ rotate: 12 }}
          transition={{ duration: 2.6, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          className="relative grid aspect-[1.6] w-[min(92vw,46rem)] place-items-center"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: -5 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 300, damping: 15 }}
        >
          <svg
            className="absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 160 100"
            preserveAspectRatio="none"
          >
            <polygon points={starPoints(18, 80, 50, 0.74)} transform="translate(2.5 3)" />
            <polygon points={starPoints(18, 80, 50, 0.74)} fill="#fff" stroke="#000" strokeWidth="1.2" />
          </svg>
          <p className="comic-title relative px-4 text-center text-[clamp(2.4rem,9vw,5.5rem)] leading-[0.9] text-[#ff3b3f]">
            {label}
          </p>
        </motion.div>
      </div>
    </>
  );
}

function PhysioScene({ label }: { label: string }) {
  // A bent leg straightens out, the same movement as the page's hero.
  const bend = useMotionValue(100);
  const footX = useTransform(bend, (deg) => 520 + 150 * Math.cos((deg * Math.PI) / 180));
  const footY = useTransform(bend, (deg) => 250 + 150 * Math.sin((deg * Math.PI) / 180));

  useEffect(() => {
    const controls = animate(bend, 0, { duration: 1, delay: 0.35, ease: EASE });
    return () => controls.stop();
  }, [bend]);

  return (
    <>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        strokeLinecap="round"
      >
        {[120, 210, 300, 390].map((r, i) => (
          <motion.circle
            key={r}
            cx="520"
            cy="250"
            stroke="#1a6186"
            strokeWidth="2"
            initial={{ r: 0 }}
            animate={{ r }}
            transition={{ delay: 0.15 + i * 0.08, duration: 0.8, ease: "easeOut" }}
          />
        ))}
        <line x1="370" y1="250" x2="520" y2="250" stroke="#ffffff" strokeWidth="34" />
        <motion.line x1="520" y1="250" x2={footX} y2={footY} stroke="#4db6ac" strokeWidth="30" />
        <circle cx="520" cy="250" r="9" fill="#074264" />
      </svg>
      <motion.p
        className="physio absolute inset-x-0 top-[62%] text-center text-5xl font-bold text-white md:text-7xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.45, ease: "easeOut" }}
      >
        {label}
      </motion.p>
    </>
  );
}

// Two lenses slide together, the way a headset's two pictures become one.
function HeadsetScene({ label }: { label: string }) {
  const lens = (side: number) => ({
    cy: 0,
    initial: { cx: side * 640, r: 150 },
    animate: { cx: side * 40, r: 215 },
    transition: { delay: 0.2, duration: 0.85, ease: EASE },
  });

  return (
    <>
      <svg className="absolute inset-0 h-full w-full" viewBox="-500 -300 1000 600" preserveAspectRatio="xMidYMid slice">
        <clipPath id="right-lens">
          <motion.circle {...lens(1)} />
        </clipPath>
        <motion.circle {...lens(-1)} fill="#d7263d" />
        <motion.circle {...lens(1)} fill="#1d4fd7" />
        <g clipPath="url(#right-lens)">
          <motion.circle {...lens(-1)} fill="#fff3ef" />
        </g>
      </svg>
      <motion.p
        className="vr-title absolute inset-0 grid place-items-center px-4 text-center text-[clamp(1.7rem,4.2vw,4.5rem)] leading-none text-[#4a0d1a]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.75, duration: 0.4, ease: "easeOut" }}
      >
        {label}
      </motion.p>
    </>
  );
}

const BURGER = ["bun", "patty", "cheese", "lettuce", "tomato", "bunTop"] as const;

function KitchenScene({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-10">
      <div className="flex w-56 flex-col-reverse md:w-80">
        {BURGER.map((layer, i) => (
          <motion.div
            key={layer}
            initial={{ y: "-80vh" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 260, damping: 21 }}
          >
            <FoodLayer food={layer} />
          </motion.div>
        ))}
      </div>
      <motion.p
        className="kitchen-title px-4 text-center text-4xl leading-none text-[#ffc21a] md:text-7xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 18 }}
      >
        {label}
      </motion.p>
    </div>
  );
}

/**
 * Lives in the root layout so the overlay survives navigation: it grows out of
 * the clicked button, plays a short scene in the project's own style, swaps the
 * page underneath, then opens up from the middle of the screen.
 */
export function RouteTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  const [overlay, setOverlay] = useState<{ label: string; theme: Theme } | null>(null);
  const busy = useRef(false);
  const onArrive = useRef<(() => void) | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cover = useMotionValue(0);
  const hole = useMotionValue(-4);
  const clipPath = useMotionTemplate`circle(${cover}px at ${x}px ${y}px)`;
  const maskImage = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${hole}px, black calc(${hole}px + 2px))`;

  useEffect(() => {
    onArrive.current?.();
    onArrive.current = null;
  }, [pathname]);

  const navigate = useCallback<Navigate>(
    async (href, label, origin, theme) => {
      if (busy.current) return;
      if (reducedMotion) {
        router.push(href);
        return;
      }

      busy.current = true;
      const radius = Math.hypot(window.innerWidth, window.innerHeight);
      x.set(origin.x);
      y.set(origin.y);
      cover.set(0);
      hole.set(-4);
      setOverlay({ label, theme });

      await animate(cover, radius, { duration: 0.75, ease: EASE });
      // Let the scene finish before the page changes underneath.
      await new Promise((resolve) => setTimeout(resolve, 650));

      const arrived = new Promise<void>((resolve) => {
        onArrive.current = resolve;
      });
      router.push(href);
      await arrived;
      await nextFrame();
      await nextFrame();

      await animate(hole, radius / 2 + 20, { duration: 0.9, ease: EASE });
      setOverlay(null);
      busy.current = false;
    },
    [cover, hole, reducedMotion, router, x, y]
  );

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      {overlay && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[1000] overflow-hidden"
          style={{
            clipPath,
            maskImage,
            WebkitMaskImage: maskImage,
            backgroundColor: BACKGROUND[overlay.theme],
          }}
        >
          {overlay.theme === "comic" ? (
            <ComicScene label={overlay.label} />
          ) : overlay.theme === "physio" ? (
            <PhysioScene label={overlay.label} />
          ) : overlay.theme === "vr" ? (
            <HeadsetScene label={overlay.label} />
          ) : overlay.theme === "kitchen" ? (
            <KitchenScene label={overlay.label} />
          ) : (
            <RouteScene label={overlay.label} />
          )}
        </motion.div>
      )}
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  href: string;
  /** Shown on the overlay while the page changes. */
  label: string;
  /** Which project's scene plays. */
  theme?: Theme;
};

export function TransitionLink({ href, label, theme = "route", ...props }: TransitionLinkProps) {
  const navigate = useContext(TransitionContext);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave new-tab / new-window clicks to the browser.
    if (!navigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const box = event.currentTarget.getBoundingClientRect();
    navigate(href, label, {
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    }, theme);
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
