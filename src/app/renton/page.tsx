import type { Metadata } from "next";
import { RentonHomepage } from "@/components/pages/RentonHomepage";

export const metadata: Metadata = {
  title: "Hunter's Extreme | Cleaning & Moving Services in Renton, WA",
  description:
    "House cleaning, carpet cleaning, moving, move-out clean, and commercial cleaning in Renton, WA. Call (253) 239-8719.",
};

export default function RentonPage() {
  return <RentonHomepage />;
}
