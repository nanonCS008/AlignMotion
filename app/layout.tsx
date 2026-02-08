import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Align Motion — Guided Movement Experience",
  description:
    "A guided movement experience designed for recovery, mobility, and everyday strength.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060918",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased bg-base text-slate-100 min-h-screen">
        <AppProvider>
          {/* Desktop top nav spacer */}
          <div className="hidden lg:block h-16" />

          <BottomNav />

          <main className="relative z-10">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
