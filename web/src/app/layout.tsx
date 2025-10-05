import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Carbon Tracker",
    default: "Carbon Tracker",
  },
  description:
    "Track your personal carbon footprint from travel, energy, diet, and waste.",
  metadataBase: new URL("https://example.com"),
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Carbon Tracker",
    description:
      "Track your personal carbon footprint from travel, energy, diet, and waste.",
    url: "https://example.com",
    siteName: "Carbon Tracker",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carbon Tracker",
    description:
      "Track your personal carbon footprint from travel, energy, diet, and waste.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="border-b border-black/10 dark:border-white/10 bg-background/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold">
              Carbon Tracker
            </Link>
            <NavBar />
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-black/10 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-black/60 dark:text-white/60">
            © {new Date().getFullYear()} Carbon Tracker
          </div>
        </footer>
      </body>
    </html>
  );
}
