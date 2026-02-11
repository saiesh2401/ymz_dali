import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["300", "400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yun Meng Ze | Dali Homestay",
  description: "Experience the serene beauty of Dali at Yun Meng Ze - A luxury homestay retreat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${lato.variable} antialiased bg-stone-50 text-stone-900`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
