import type { Metadata } from "next";
import { Fraunces, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geistMono.variable} [scrollbar-gutter:stable]`}>
      <body className="mx-auto max-w-5xl bg-stone-50 px-12 py-36 font-sans antialiased">
        {children}
        <footer className="mt-24 text-sm text-stone-400">
          <p>A Shaon Hossain production</p>
          <p>Copyright 2026</p>
        </footer>
      </body>
    </html>
  );
}
