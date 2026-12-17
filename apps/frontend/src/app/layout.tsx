import type { Metadata } from "next";
import "../styles/globals.css";
import { Providers } from "@/components/Providers";
import { AIChatbot } from "@/components/AIChatbot";
import { ScrollProgress } from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Nikhil Hadbe — Full-Stack Engineer & AI Systems Architect",
  description:
    "Building resilient distributed backends, real-time AI interfaces, and spatial web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Public+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#0F172A] font-body min-h-screen antialiased selection:bg-sky-500/20 selection:text-sky-700 overflow-x-hidden">
        <Providers>
          <ScrollProgress />
          {children}
          <AIChatbot />
        </Providers>
      </body>
    </html>
  );
}
