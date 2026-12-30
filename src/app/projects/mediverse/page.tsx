import type { Metadata } from "next";
import MediVersePage from "@/components/mediverse/MediVersePage";

export const metadata: Metadata = {
  title: "MediVerse - VR medical training | Maddox",
  description:
    "A Unity VR prototype for learning 3D anatomy and practising basic laparoscopic skills. In progress as a final-year project at SAKEC.",
};

export default function Page() {
  return <MediVersePage />;
}
