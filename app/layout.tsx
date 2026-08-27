import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const archivo = localFont({
  src: "../public/fonts/archivo-latin.woff2",
  variable: "--font-archivo",
  display: "swap",
  weight: "400 800",
  style: "normal",
});

export const metadata: Metadata = {
  title: "MMK Strategy & Solutions",
  description:
    "Strategy, marketing, and development under one roof. MMK takes ideas from first brief to measurable impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
