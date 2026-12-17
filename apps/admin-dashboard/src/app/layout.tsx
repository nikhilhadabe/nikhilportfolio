import type { Metadata } from "next";
import "../styles/globals.css";
import { Toaster } from "sonner";
import { ApolloWrapper } from "@/lib/apollo-wrapper";

export const metadata: Metadata = {
  title: "Admin Console | Nikhil Portfolio",
  description: "Administrative interface for the AI Portfolio Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Public+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-black min-h-screen antialiased">
        <ApolloWrapper>{children}</ApolloWrapper>
        <Toaster theme="light" position="bottom-right" />
      </body>
    </html>
  );
}
