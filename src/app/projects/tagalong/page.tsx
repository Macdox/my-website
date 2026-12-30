import type { Metadata } from "next";
import localFont from "next/font/local";
import TagAlongPage from "@/components/tagalong/TagAlongPage";

// Self-hosted so the build does not depend on Google Fonts responses.
const spartan = localFont({
  src: "./fonts/league-spartan-latin.woff2",
  weight: "600 700",
  variable: "--font-spartan",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TagAlong - Preference-aware ride pooling | Maddox",
  description:
    "TagAlong pools riders who share a route, checks every match against four rules, and splits fares by the segments each rider uses. Build in progress.",
};

export default function Page() {
  return (
    <div className={`${spartan.variable} ${inter.variable}`}>
      <TagAlongPage />
    </div>
  );
}
