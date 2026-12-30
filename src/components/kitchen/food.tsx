export type Food = "bun" | "patty" | "cheese" | "lettuce" | "tomato";

export const FOOD_NAMES: Record<Food, string> = {
  bun: "Bun",
  patty: "Patty",
  cheese: "Cheese",
  lettuce: "Lettuce",
  tomato: "Tomato",
};

type Layer = Food | "bunTop";

const LAYERS: Record<Layer, { height: number; art: React.ReactNode }> = {
  bunTop: {
    height: 40,
    art: (
      <>
        <path d="M6 38C4 14 28 3 60 3s56 11 54 35Z" fill="#f0a93b" />
        <path d="M18 25C24 14 38 9 56 9" stroke="#ffd58a" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M52 17h5M72 12h5M88 21h5M66 25h5M36 26h5" stroke="#fff1cf" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  tomato: { height: 12, art: <rect x="10" y="1" width="100" height="10" rx="5" fill="#e5261f" /> },
  lettuce: {
    height: 16,
    art: (
      <path
        d="M3 6C8 0 112 0 117 6c1 8-9 11-14 5-6 7-14 7-19 0-6 7-14 7-19 0-6 7-14 7-19 0-6 7-14 7-19 0C21 18 2 16 3 6Z"
        fill="#5cb531"
      />
    ),
  },
  cheese: { height: 16, art: <path d="M6 1h108l-5 6H92L80 15 68 7H11Z" fill="#ffcf24" /> },
  patty: { height: 20, art: <rect x="7" y="1" width="106" height="18" rx="9" fill="#6b2c17" /> },
  bun: { height: 20, art: <path d="M8 1h104v7c0 7-6 11-14 11H22C14 19 8 15 8 8Z" fill="#e39a2d" /> },
};

export function FoodLayer({ food, className = "" }: { food: Layer; className?: string }) {
  const { height, art } = LAYERS[food];
  return (
    <svg viewBox={`0 0 120 ${height}`} className={`block w-full overflow-visible ${className}`} aria-hidden="true">
      {art}
    </svg>
  );
}

const ORDER: Food[] = ["bun", "patty", "cheese", "lettuce", "tomato"];

/** Bottom to top, with the bun closing over whatever is on it. */
export function stackOf(foods: Food[]): Layer[] {
  const layers: Layer[] = ORDER.filter((food) => foods.includes(food));
  return foods.includes("bun") && foods.length > 1 ? [...layers, "bunTop"] : layers;
}

// Seen from above, so each one still reads at ticket size
const ICONS: Record<Food, React.ReactNode> = {
  bun: (
    <>
      <path d="M4 21C4 9 11 5 20 5s16 4 16 16Z" fill="#f0a93b" />
      <path d="M4 25h32v3c0 4-3 7-7 7H11c-4 0-7-3-7-7Z" fill="#e39a2d" />
      <path d="M13 13h3M22 10h3M27 16h3M18 17h3" stroke="#fff1cf" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  patty: (
    <>
      <circle cx="20" cy="20" r="16" fill="#6b2c17" stroke="#a65a3a" strokeWidth="2" />
      <path d="M12 15l13-5M11 22l18-7M15 29l14-6" stroke="#a65a3a" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  cheese: (
    <>
      <path d="M4 22L30 7c4 2 6 7 6 12v14H4Z" fill="#ffcf24" />
      <path d="M4 22h32" stroke="#d99a00" strokeWidth="2.5" />
      <circle cx="13" cy="28" r="2.8" fill="#d99a00" />
      <circle cx="26" cy="28" r="3.4" fill="#d99a00" />
    </>
  ),
  lettuce: (
    <>
      <path
        d="M20 3c5-1 7 3 10 4 4 1 6 5 5 9 2 4 1 9-3 11-1 5-6 8-10 7-4 3-10 2-12-2-5-1-7-6-6-10-2-5 1-9 4-10 1-5 7-9 12-9Z"
        fill="#5cb531"
      />
      <path d="M20 33V11M20 20l-8-5M20 20l8-5M20 28l-7-4M20 28l7-4" stroke="#c4ec9f" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </>
  ),
  tomato: (
    <>
      <circle cx="20" cy="20" r="16" fill="#e5261f" />
      <circle cx="20" cy="20" r="11.5" fill="#ff7a68" />
      <path d="M20 9v22M10.500 14.500l19 11M10.500 25.500l19-11" stroke="#e5261f" strokeWidth="3" />
    </>
  ),
};

export function FoodIcon({ food, className = "" }: { food: Food; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`block w-full ${className}`} aria-hidden="true">
      {ICONS[food]}
    </svg>
  );
}
