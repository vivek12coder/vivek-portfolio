import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; // Assuming these exist from template, otherwise adjust
import Navbar from "@/components/Navbar";
import NeuralNetworkBackground from "@/components/NeuralNetworkBackground";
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
  title: "Vivek | Portfolio",
  description: "AI/ML Engineer & Full Stack Developer",
  openGraph: {
    images: ["/IMG_8681.JPG"],
  },
  icons: {
    icon: "/IMG_8681.JPG",
  },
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
        <NeuralNetworkBackground />
        <Navbar />
        <main className="pt-24 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
