import type { Metadata } from "next";
import { Inter, Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "devnolife studio — Full-Stack & AI Software Studio",
  description:
    "devnolife studio is a full-stack & AI software studio in Makassar, Indonesia. We turn vague ideas into reliable, production-grade products — web apps, SaaS dashboards, and AI tools — and stay with them for the long haul. Founded by Andi Agung Dwi Arya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="font-sans antialiased selection:bg-mogoYellow selection:text-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
