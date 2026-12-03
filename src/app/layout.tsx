import type { Metadata } from "next";
import { Suspense } from "react";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { LocationSwitcher } from "@/components/shared/LocationSwitcher";
import { SmoothScrollProvider } from "@/components/shared/SmoothScrollProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hunter's Extreme | Local Cleaning & Moving Services in Washington",
  description:
    "Reliable house cleaning, carpet cleaning, moving, move-out clean, and commercial cleaning across Puyallup, Tacoma, Renton, Seattle, and Bonney Lake.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} antialiased`}
    >
      <body className="font-sans bg-white text-neutral-900 overflow-x-hidden selection:bg-neutral-900 selection:text-white">
        <Suspense fallback={null}>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <LocationSwitcher />
        </Suspense>
      </body>
    </html>
  );
}
