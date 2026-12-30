"use client";

import { useEffect, useReducer } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FOOD_NAMES, FoodIcon, FoodLayer, stackOf, type Food } from "./food";

type Recipe = { name: string; price: number; foods: Food[] };

// The recipes and prices are the ones in the Unity build
const BURGER: Recipe = { name: "Burger", price: 20, foods: ["bun", "patty", "lettuce", "tomato"] };
const CHEESEBURGER: Recipe = { name: "Cheeseburger", price: 25, foods: ["bun", "patty", "cheese", "lettuce", "tomato"] };
const SALAD: Recipe = { name: "Salad", price: 10, foods: ["lettuce", "tomato"] };

const LEVELS = [
  { name: "Easy", menu: [BURGER] },
  { name: "Medium", menu: [BURGER, CHEESEBURGER, SALAD] },
];

const ROUND = 60_000;
const COOKED = 3_000;
const BURNT = 9_000;
const CHOPS = 3;
const STATIONS: Food[] = ["bun", "patty", "cheese", "lettuce", "tomato"];

type State = {
  phase: "idle" | "play" | "over";
  level: number;
  orders: { id: number; recipe: Recipe }[];
  nextId: number;
  plate: Food[];
  chop: { food: Food; count: number } | null;
  /** Milliseconds in the pan, or null when it is empty. */
  pan: number | null;
  money: number;
  left: number;
  note: string;
  served: number;
};

type Action =
  | { type: "start"; level: number }
  | { type: "tick"; ms: number }
  | { type: "use"; food: Food }
  | { type: "deliver" }
  | { type: "bin" };

const START: State = {
  phase: "idle",
  level: 0,
  orders: [
    { id: 0, recipe: BURGER },
    { id: 1, recipe: BURGER },
  ],
  nextId: 2,
  plate: [],
  chop: null,
  pan: null,
  money: 0,
  left: ROUND,
  note: "Fill the orders on the left.",
  served: 0,
};

const pick = (level: number) => {
  const { menu } = LEVELS[level];
  return menu[Math.floor(Math.random() * menu.length)];
};

const add = (state: State, food: Food): State => ({
  ...state,
  plate: [...state.plate, food],
  note: `${FOOD_NAMES[food]} on the plate.`,
});

function reduce(state: State, action: Action): State {
  if (action.type === "start") {
    return {
      ...START,
      phase: "play",
      level: action.level,
      orders: [
        { id: 0, recipe: BURGER },
        { id: 1, recipe: pick(action.level) },
      ],
      note: "Start with the patty, it takes time.",
    };
  }
  if (state.phase !== "play") return state;

  if (action.type === "tick") {
    const left = state.left - action.ms;
    if (left <= 0) return { ...state, left: 0, phase: "over", chop: null };
    const pan = state.pan === null ? null : state.pan + action.ms;
    const crossed = (mark: number) => pan !== null && state.pan !== null && state.pan < mark && pan >= mark;
    return {
      ...state,
      left,
      pan,
      note: crossed(BURNT) ? "The patty burned." : crossed(COOKED) ? "The patty is ready." : state.note,
    };
  }

  if (action.type === "bin") return { ...state, plate: [], note: "Plate cleared." };

  if (action.type === "deliver") {
    const match = state.orders.find(
      ({ recipe }) =>
        recipe.foods.length === state.plate.length && recipe.foods.every((food) => state.plate.includes(food))
    );
    if (!match) return { ...state, note: "Delivered incorrect recipe!" };
    return {
      ...state,
      money: state.money + match.recipe.price,
      served: state.served + 1,
      plate: [],
      nextId: state.nextId + 1,
      orders: [
        ...state.orders.filter((order) => order !== match),
        { id: state.nextId, recipe: pick(state.level) },
      ],
      note: "Delivered correct recipe!",
    };
  }

  const { food } = action;
  if (food === "patty") {
    if (state.pan === null) return { ...state, pan: 0, note: "Cooking a patty." };
    if (state.pan < COOKED) return { ...state, note: "Not cooked yet." };
    if (state.pan >= BURNT) return { ...state, pan: null, note: "Burned patty thrown away." };
    if (state.plate.includes("patty")) return { ...state, note: "There is already a patty on the plate." };
    return add({ ...state, pan: null }, "patty");
  }
  if (state.plate.includes(food)) return { ...state, note: `${FOOD_NAMES[food]} is already on the plate.` };
  if (food === "bun") return add(state, "bun");
  const count = state.chop?.food === food ? state.chop.count + 1 : 1;
  if (count >= CHOPS) return add({ ...state, chop: null }, food);
  return { ...state, chop: { food, count }, note: `Chopping ${FOOD_NAMES[food].toLowerCase()}.` };
}

function Chef({ served }: { served: number }) {
  return (
    <motion.svg
      key={served}
      viewBox="0 0 100 130"
      className="w-full"
      aria-hidden="true"
      initial={served ? { y: 0, rotate: 0 } : false}
      animate={served ? { y: [0, -34, 0, -14, 0], rotate: [0, -8, 6, 0, 0] } : {}}
      transition={{ duration: 0.8 }}
    >
      <ellipse cx="50" cy="122" rx="38" ry="7" fill="#3a1508" opacity="0.18" />
      <circle cx="50" cy="84" r="38" fill="#ffc21a" />
      <circle cx="50" cy="36" r="27" fill="#ffcd3c" />
      <circle cx="40" cy="34" r="3.6" fill="#3a1508" />
      <circle cx="60" cy="34" r="3.6" fill="#3a1508" />
      <path d="M42 45q8 7 16 0" stroke="#3a1508" strokeWidth="3" strokeLinecap="round" fill="none" />
    </motion.svg>
  );
}

const big =
  "kitchen-title min-h-12 rounded-xl px-5 text-lg transition-[translate,background-color] duration-150 active:translate-y-0.5 disabled:opacity-45 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1f6fd1] md:text-xl";

export default function CookGame() {
  const [state, dispatch] = useReducer(reduce, START);
  const playing = state.phase === "play";

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => dispatch({ type: "tick", ms: 100 }), 100);
    return () => clearInterval(timer);
  }, [playing]);

  const progress = (food: Food) => {
    if (food === "patty") return state.pan === null ? 0 : Math.min(1, state.pan / COOKED);
    return state.chop?.food === food ? state.chop.count / CHOPS : 0;
  };
  const panState = state.pan === null ? "Cook" : state.pan < COOKED ? "Cooking" : state.pan < BURNT ? "Ready" : "Burned";

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#8a3413] p-3 text-white sm:p-4">
      <div className="kitchen-tiles relative rounded-lg text-[#3a1508]">
        <div className="flex items-start justify-between gap-3 p-3 md:p-5">
          <ul aria-label="Recipes waiting" className="w-40 space-y-2 md:w-56">
            <AnimatePresence initial={false} mode="popLayout">
              {state.orders.map(({ id, recipe }) => (
                <motion.li
                  layout
                  key={id}
                  initial={{ x: -120, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ y: -30, opacity: 0 }}
                  className="rounded-lg bg-[#3a1508] px-3 py-2 text-white"
                >
                  <p className="flex justify-between gap-2 font-bold">
                    <span>{recipe.name}</span>
                    <span>${recipe.price}</span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5">
                    {recipe.foods.map((food) => (
                      <span key={food} className={`w-5 md:w-7 ${state.plate.includes(food) ? "opacity-30" : ""}`}>
                        <FoodIcon food={food} />
                      </span>
                    ))}
                    <span className="sr-only">{recipe.foods.map((food) => FOOD_NAMES[food]).join(", ")}</span>
                  </p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="text-right">
            <p className="kitchen-title text-2xl leading-tight text-[#c8170f] md:text-4xl">${state.money}</p>
            <p className="text-lg font-bold tabular-nums">{Math.ceil(state.left / 1000)}s left</p>
            <p className="font-bold">Level: {LEVELS[state.level].name}</p>
          </div>
        </div>

        <div className="flex h-44 items-end justify-center gap-6 px-4 pb-4 md:h-52 md:gap-12">
          <div className="w-20 md:w-28">
            <Chef served={state.served} />
          </div>
          <div className="w-32 md:w-40">
            <div className="flex flex-col-reverse px-3">
              <AnimatePresence>
                {stackOf(state.plate).map((layer) => (
                  <motion.div
                    key={layer}
                    layout
                    initial={{ y: -90, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -60, opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  >
                    <FoodLayer food={layer} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="h-3 rounded-[50%] bg-white shadow-[0_4px_0_#b9aca5]" />
          </div>
        </div>
        <p aria-live="polite" className="min-h-11 px-4 pb-3 text-center text-lg font-bold">
          {state.note}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-3">
        {STATIONS.map((food) => (
          <button
            key={food}
            type="button"
            disabled={!playing}
            onClick={() => dispatch({ type: "use", food })}
            className="relative flex min-h-24 flex-col items-center justify-between overflow-hidden rounded-lg bg-[#c98648] px-1 pb-2 pt-3 font-bold text-[#2b0f05] transition-colors hover:bg-[#dc9c5e] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white md:min-h-28"
          >
            <motion.span
              className="flex w-9 flex-1 items-center md:w-12"
              animate={food === "patty" && panState === "Cooking" ? { rotate: [0, -6, 6, 0] } : { rotate: 0 }}
              transition={food === "patty" && panState === "Cooking" ? { duration: 0.5, repeat: Infinity } : { duration: 0.1 }}
            >
              <span className={`w-full ${food === "patty" && panState === "Burned" ? "brightness-[0.25]" : ""}`}>
                <FoodIcon food={food} />
              </span>
            </motion.span>
            <span className="text-[0.8rem] leading-tight sm:text-base">{FOOD_NAMES[food]}</span>
            <span className="text-[0.8rem] leading-tight sm:text-base">
              {food === "patty" ? panState : food === "bun" ? "Add" : "Chop"}
            </span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-1.5 origin-left ${
                food === "patty" && panState === "Burned" ? "bg-[#c8170f]" : "bg-[#2f7d1c]"
              }`}
              style={{ transform: `scaleX(${progress(food)})` }}
            />
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
        <button
          type="button"
          disabled={!playing || state.plate.length === 0}
          onClick={() => dispatch({ type: "deliver" })}
          className={`${big} bg-[#ffc21a] text-[#3a1508] hover:bg-[#ffd454]`}
        >
          Deliver
        </button>
        <button
          type="button"
          disabled={!playing || state.plate.length === 0}
          onClick={() => dispatch({ type: "bin" })}
          className={`${big} bg-[#1f6fd1] hover:bg-[#1a5db0]`}
        >
          Bin it
        </button>
      </div>

      <AnimatePresence>
        {!playing && (
          <motion.div
            className="absolute inset-0 grid place-items-center bg-[#3a1508]/85 p-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div>
              <p className="kitchen-title text-4xl leading-none md:text-6xl">
                {state.phase === "over" ? `You made $${state.money}` : "Orders are waiting"}
              </p>
              <p className="mx-auto mt-4 max-w-sm text-lg font-bold">
                {state.phase === "over"
                  ? `${state.served} ${state.served === 1 ? "order" : "orders"} served in a minute.`
                  : "Cook, chop and deliver as many as you can in one minute."}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {LEVELS.map((level, i) => (
                  <button
                    key={level.name}
                    type="button"
                    onClick={() => dispatch({ type: "start", level: i })}
                    className={`${big} ${i ? "bg-[#e5261f] hover:bg-[#c8170f]" : "bg-[#ffc21a] text-[#3a1508] hover:bg-[#ffd454]"}`}
                  >
                    Play {level.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
