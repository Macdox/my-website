import type { Metadata } from "next";
import PhysioCuroPage from "@/components/physiocuro/PhysioCuroPage";

export const metadata: Metadata = {
  title: "PhysioCuro - Physiotherapy clinic website | Maddox",
  description:
    "The website for PhysioCuro, a physiotherapy clinic in Dombivli East, with treatment pages and appointment booking.",
};

export default function Page() {
  return <PhysioCuroPage />;
}
