import type { Metadata } from "next";
import PratishthaPage from "@/components/pratishtha/PratishthaPage";

export const metadata: Metadata = {
  title: "Pratishtha - College festival website | Maddox",
  description:
    "The website for Pratishtha, SAKEC's annual festival: event registration, secure payments, role-based access and an admin panel.",
};

export default function Page() {
  return <PratishthaPage />;
}
