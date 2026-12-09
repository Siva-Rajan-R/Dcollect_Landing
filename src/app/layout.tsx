import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import { ThemeFavicon } from "@/components/ThemeFavicon";
import { Footer } from "@/components/Footer";
import { appUrl } from "./app-url";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DCollect — Unified Workspace Operations Platform",
  description:
    "Unify structured forms, dynamic QR & trackable links, digital business cards, multi-currency invoicing, automated email campaigns, assets management, documentation, and task tracking in isolated team workspaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${fredoka.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <ThemeFavicon />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer appUrl={appUrl} />
      </body>
    </html>
  );
}
