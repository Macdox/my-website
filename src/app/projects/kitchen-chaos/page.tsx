import type { Metadata } from "next";
import KitchenPage from "@/components/kitchen/KitchenPage";

export const metadata: Metadata = {
  title: "Kitchen Chaos - Unity cooking game | Maddox",
  description:
    "A 3D cooking game in Unity, built while learning from Code Monkey's course, with an added difficulty level system. Play a small version in the browser.",
};

export default function Page() {
  return <KitchenPage />;
}
