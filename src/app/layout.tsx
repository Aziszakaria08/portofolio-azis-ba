import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Azis Zakaria — IT Business Analyst Portfolio",
    template: "%s | Azis Zakaria — IT Business Analyst",
  },
  description:
    "Portofolio profesional Azis Zakaria, IT Business Analyst dengan fokus pada implementasi ERP, pemetaan proses bisnis (BPMN 2.0), analisis sistem (ERD & Wireframe), migrasi data master, dan orkestrasi UAT.",
  keywords: [
    "IT Business Analyst",
    "Azis Zakaria",
    "BPMN",
    "ERP Implementation",
    "System Analysis",
    "UAT",
    "ERD",
    "Business Analyst Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Azis Zakaria — IT Business Analyst Portfolio",
    description:
      "Studi kasus implementasi ERP, pemetaan BPMN, analisis sistem, migrasi ±7.950 data master, dan UAT.",
    siteName: "Azis Zakaria Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Azis Zakaria — IT Business Analyst Portfolio",
    description:
      "Studi kasus implementasi ERP, pemetaan BPMN, analisis sistem, dan UAT.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
