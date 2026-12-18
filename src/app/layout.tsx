import type { Metadata, Viewport } from "next";
import {
  Geist,
  Geist_Mono,
  Playfair_Display,
  Press_Start_2P,
  Syne,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const pressStart = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#04060b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mahanand Sharma | Software Engineer — React.js, Next.js & MERN Stack",
  description:
    "Portfolio of Mahanand Sharma, a Software Engineer specializing in React.js, Next.js, and MERN Stack development with enterprise experience at Tata Consultancy Services.",
  keywords: [
    "Mahanand Sharma",
    "Software Engineer",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "MERN Stack",
    "TypeScript",
    "Three.js",
    "Portfolio",
  ],
  authors: [{ name: "Mahanand Sharma" }],
  creator: "Mahanand Sharma",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Mahanand Sharma | Software Engineer — React.js, Next.js & MERN Stack",
    description:
      "Engineering Digital Experiences That Feel Extraordinary. Explore interactive 3D works, enterprise frontend experience, and full-stack projects.",
    siteName: "Mahanand Sharma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahanand Sharma | Software Engineer",
    description:
      "Software Engineer specializing in React.js, Next.js, and MERN Stack development.",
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
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${playfair.variable} ${pressStart.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#04060b] text-slate-50 selection:bg-cyan-400/25 selection:text-white">
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none fixed inset-0 z-50 opacity-70 mix-blend-overlay"
        />
        {children}
      </body>
    </html>
  );
}
