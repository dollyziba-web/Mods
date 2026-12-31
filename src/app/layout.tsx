import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CursorFollower } from "@/components/CursorFollower";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://zibadigital.dev"),
  title: {
    default: "ZIBA | Minecraft Modpack Development & Performance Engineering",
    template: "%s | ZIBA",
  },
  description:
    "ZIBA is a specialist Minecraft development studio engineering custom modpacks, performance optimization, crash debugging, custom mods, and modded server systems.",
  keywords: [
    "Minecraft modpack developer",
    "Minecraft modpack development",
    "Minecraft modpack optimization",
    "Minecraft crash fixing",
    "Minecraft mod debugging",
    "Custom Minecraft mods",
    "Minecraft server development",
    "Minecraft mod compatibility",
  ],
  authors: [{ name: "ZIBA", url: "mailto:zibadigital15@gmail.com" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ZIBA",
    title: "ZIBA | Minecraft Modpack Development & Performance Engineering",
    description:
      "We engineer powerful Minecraft experiences through custom modpack development, advanced optimization, intelligent debugging, and tailored game systems.",
    images: [
      {
        url: "/images/hero-minecraft.jpg",
        width: 1920,
        height: 1080,
        alt: "ZIBA Minecraft Development & Performance Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZIBA | Minecraft Modpack Development & Performance Engineering",
    description:
      "Custom Minecraft modpack development, performance optimization, crash debugging, and server engineering.",
    images: ["/images/hero-minecraft.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080B0A] text-[#F1F5F2] antialiased flex flex-col">
        <CursorFollower />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
