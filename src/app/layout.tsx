import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "オピオイド換算・組成設計",
  description: "緩和ケア向けオピオイド換算および持続皮下注の組成設計アプリ",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "オピオイド換算",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.className} bg-gray-100 min-h-screen pb-safe`}>
        {children}
      </body>
    </html>
  );
}
