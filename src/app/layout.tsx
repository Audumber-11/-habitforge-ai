import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/session-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HabitForge AI — Build Better Habits",
    template: "%s | HabitForge AI",
  },
  description:
    "A daily-use productivity operating system to track habits, manage tasks, monitor goals, and build discipline with AI-powered insights.",
  keywords: [
    "habits",
    "productivity",
    "task management",
    "AI",
    "goals",
    "streak tracking",
  ],
  authors: [{ name: "HabitForge AI" }],
  openGraph: {
    title: "HabitForge AI — Build Better Habits",
    description:
      "Transform your daily routine with AI-powered habit tracking and productivity tools.",
    type: "website",
    siteName: "HabitForge AI",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0f13" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        <ThemeProvider>
          <SessionProvider>{children}</SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
