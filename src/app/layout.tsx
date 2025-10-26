import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StudySpark - Find your flow—with a buddy",
  description: "StudySpark pairs students in compatible focus sessions with timers, shared goals, and gentle accountability.",
  keywords: ["study", "productivity", "focus", "accountability", "students", "study buddy"],
  authors: [{ name: "StudySpark" }],
  openGraph: {
    title: "StudySpark - Find your flow—with a buddy",
    description: "StudySpark pairs students in compatible focus sessions with timers, shared goals, and gentle accountability.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
