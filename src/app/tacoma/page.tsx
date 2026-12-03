import type { Metadata } from "next";
import { TacomaHomepage } from "@/components/pages/TacomaHomepage";

export const metadata: Metadata = {
  title: "Hunter's Extreme | Cleaning & Moving Services in Tacoma, WA",
  description:
    "Reliable house cleaning, carpet cleaning, moving, move-out clean, and commercial cleaning in Tacoma, WA. Call (253) 239-8719.",
};

export default function TacomaPage() {
  return <TacomaHomepage />;
}
