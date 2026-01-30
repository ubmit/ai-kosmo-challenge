import type { Metadata } from "next";
import { Manrope, Urbanist } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const urbanist = Urbanist({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Kosmo Testimonials",
  description: "What they say about us carousel section.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${urbanist.variable} ${manrope.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
