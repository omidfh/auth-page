// app/layout.tsx
import { Noto_Sans_Arabic, Inter } from "next/font/google";
import "./global.css";
import { Suspense } from "react";
import Loader from "./_components/Loader/Loader";

// Configure Noto Sans Arabic for Persian/Arabic text
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-arabic",
  display: "swap",
});

// Keep Inter for English text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${notoSansArabic.variable}`}>
        <Suspense fallback={<Loader />}>{children}</Suspense>
      </body>
    </html>
  );
}
