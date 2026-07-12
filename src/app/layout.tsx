import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "GenX Rebirth | AI with Rye",
  description:
    "The membership for experienced professionals rebuilding their careers with AI. Skills, systems, and two live sessions a month. No hype. No fluff. Built by Rye the AI Guy.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  openGraph: {
    title: "GenX Rebirth | AI with Rye",
    description:
      "You are not behind. You are early. Rebuild your career with AI skills, agent systems, and a community that presents real findings.",
    siteName: "AI with Rye",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
