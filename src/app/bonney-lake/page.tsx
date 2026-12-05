import type { Metadata } from "next";
import { BonneyLakeHomepage } from "@/components/pages/BonneyLakeHomepage";

export const metadata: Metadata = {
  title: "Hunter's Extreme | Cleaning Services in Bonney Lake, WA",
  description:
    "House cleaning, carpet cleaning, move in & move out cleaning, and commercial cleaning in Bonney Lake & Lake Tapps, WA. Call (253) 239-8719.",
};

export default function BonneyLakePage() {
  return <BonneyLakeHomepage />;
}
