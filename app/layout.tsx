import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AIChatbot from "@/components/AIChatbot";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saad Ahmad — Software Engineer | AI-Native Development",
  description:
    "Software Engineer specializing in multi-agent AI systems, distributed backends, and cross-platform products. Currently at EPAM Systems, Hyderabad.",
  keywords: [
    "Saad Ahmad",
    "Software Engineer",
    "AI Engineering",
    "Multi-Agent Systems",
    "Distributed Systems",
    "Flutter",
    "Next.js",
    "EPAM Systems",
  ],
  authors: [{ name: "Saad Ahmad" }],
  openGraph: {
    title: "Saad Ahmad — Software Engineer | AI-Native Development",
    description:
      "Building multi-agent systems that automate SDLC, distributed backends that scale, and cross-platform products that ship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen antialiased transition-colors duration-300">
        <ThemeProvider>
          {children}
          <AIChatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
