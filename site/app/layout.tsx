import type { Metadata } from "next";
import { headers } from "next/headers";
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

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";

  return {
    metadataBase: new URL(`${protocol}://${host}`),
    title: "PeterIndex | Remember people. Find opportunities.",
    description:
      "Networking intelligence that helps you remember people, understand context, and discover opportunities.",
    openGraph: {
      title: "PeterIndex | Remember people. Find opportunities.",
      description: "Networking intelligence that helps you remember people, understand context, and discover opportunities.",
    },
    twitter: {
      card: "summary_large_image",
      title: "PeterIndex | Remember people. Find opportunities.",
      description: "Networking intelligence that helps you remember people, understand context, and discover opportunities.",
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
