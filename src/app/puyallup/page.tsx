import type { Metadata } from "next";
import { PuyallupHomepage } from "@/components/pages/PuyallupHomepage";

export const metadata: Metadata = {
  title: "Hunter's Extreme | Cleaning & Moving Services in Puyallup, WA",
  description:
    "House cleaning, carpet cleaning, moving, move-out clean, and commercial cleaning in Puyallup, WA. Call (253) 239-8719.",
};

export default function PuyallupPage() {
  return <PuyallupHomepage />;
}
