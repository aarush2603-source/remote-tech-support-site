import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RemoteFix IT – US‑Grade Remote Tech Support",
  description:
    "US-based remote tech support for PC and Mac optimization, virus removal, Wi‑Fi and printer setup, and small business IT troubleshooting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 bg-gradient-to-b from-slate-50 to-slate-100/60 dark:from-background dark:to-background">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
