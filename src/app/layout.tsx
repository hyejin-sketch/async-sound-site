import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ASYNC — From Nature to Sound",
  description:
    "ASYNC is a modular sound object project inspired by Ryuichi Sakamoto. Natural sounds are translated into forms, colors, and textures.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${display.variable} antialiased`}>
      <body className="bg-white text-[#111111]">{children}</body>
    </html>
  );
}
