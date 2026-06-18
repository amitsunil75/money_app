import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./legacy.css";
import "./legacy-extensions.css";
import "./mobile.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "How to Make Money Online — AI Tools Directory",
  description:
    "Complete directory — video, marketing, branding, photo, coding, beauty, shopping, healthcare, dentistry, psychiatry & more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
