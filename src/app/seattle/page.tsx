import type { Metadata } from "next";
import { SeattleHomepage } from "@/components/pages/SeattleHomepage";

export const metadata: Metadata = {
  title: "Hunter's Extreme | Cleaning & Moving Services in Seattle, WA",
  description:
    "House cleaning, carpet cleaning, moving, move-out clean, and commercial cleaning in Seattle, WA. Call (253) 239-8719.",
};

export default function SeattlePage() {
  return <SeattleHomepage />;
}
