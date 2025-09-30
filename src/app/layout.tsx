import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wolf Theme Site",
  description: "A wolf-themed website with Home, About, and Contact pages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="bg-secondary p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-accent">Wolf Pack</h1>
            <ul className="flex space-x-4">
              <li><Link href="/" className="text-foreground hover:text-accent">Home</Link></li>
              <li><Link href="/about" className="text-foreground hover:text-accent">About</Link></li>
              <li><Link href="/contact" className="text-foreground hover:text-accent">Contact</Link></li>
            </ul>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
