import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GTA VI - The Ultimate Newsletter",
  description: "Get the latest updates, rumors, and news about Grand Theft Auto VI.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased selection:bg-pink-500/30 selection:text-pink-200`}>
        {children}
      </body>
    </html>
  );
}
