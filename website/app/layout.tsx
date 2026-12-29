import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800", "900"],
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
});

const title = "Contral: Linux developer workflow suite for Linux developers";
const description =
  "Contral launches apps, manages services on four init systems, and monitors the system, in one Linux workflow suite.";

export const metadata: Metadata = {
  metadataBase: new URL("https://contral.dev"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/share.jpg"] },
  other: { "page-type": "software", "site-kind": "software" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0d",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable}`}>
      <body className="bg-[#0b0b0d] text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
