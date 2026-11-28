import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
});

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "SOLENNE — Architecture Studio",
  description:
    "SOLENNE is an architectural studio rooted in light, permanence, and tectonic honesty. We design around the sun first, and the walls follow.",
  openGraph: {
    title: "SOLENNE — Architecture Studio",
    description:
      "SOLENNE is an architectural studio rooted in light, permanence, and tectonic honesty.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F1E9DC] text-[#10181A] selection:bg-[#E2A23B]/30 selection:text-[#10181A]">
        {children}
      </body>
    </html>
  );
}
