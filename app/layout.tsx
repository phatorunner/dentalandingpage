import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const citadelScript = localFont({
  src: "../public/fonts/CitadelScriptStd.otf",
  variable: "--font-cursive",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Denta — All-in-One Dental Studio Design House",
  description:
    "Architectural design for revamping dental studios, clinical equipment sourcing, rebranding, and bespoke website creation under one roof.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230B1D1E'/%3E%3Cpath d='M16 6L25 11.2V20.8L16 26L7 20.8V11.2L16 6Z' fill='none' stroke='%23F1FAF9' stroke-width='2'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${citadelScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F1FAF9] text-[#0B1D1E] selection:bg-[#0E8A8F]/15 selection:text-[#0B1D1E]">
        {children}
      </body>
    </html>
  );
}
