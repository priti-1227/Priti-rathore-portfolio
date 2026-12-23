import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@/components/analytics"
import ClientLayout from "./client"
import { Suspense } from "react"
import { Mona_Sans as FontSans } from "next/font/google"
import { cn } from "@/lib/utils"
import "./globals.css"

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://priti-rathore.dev"),
  title: "Priti Rathore | Full Stack Software Engineer",
  description:
    "Portfolio of Priti Rathore, a Full Stack Software Engineer and Graduate Apprentice at ISRO's Space Applications Centre, working across React, TypeScript, Node.js, Python, and Flask.",
  keywords: [
    "Priti Rathore",
    "Software Engineer",
    "Full Stack Developer",
    "React.js",
    "TypeScript",
    "Node.js",
    "JavaScript",
    "Python",
    "Flask",
    "SQLite",
    "MongoDB",
    "PostgreSQL",
    "ISRO",
  ],
  authors: [{ name: "Priti Rathore" }],
  creator: "Priti Rathore",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://priti-rathore.dev",
    title: "Priti Rathore | Full Stack Software Engineer",
    description:
      "Portfolio of Priti Rathore, a Full Stack Software Engineer and Graduate Apprentice at ISRO's Space Applications Centre.",
    siteName: "Priti Rathore Portfolio",
    images: [
      {
        url: "/favicon.png",
        width: 512,
        height: 512,
        alt: "Priti Rathore Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Priti Rathore | Full Stack Software Engineer",
    description:
      "Portfolio of Priti Rathore, a Full Stack Software Engineer and Graduate Apprentice at ISRO's Space Applications Centre.",
    images: ["/favicon.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <style>{`
          :root {
            --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
          }

          body {
            font-family: var(--font-sans);
          }
        `}</style>
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-cyan px-4 py-2 font-semibold text-obsidian transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Suspense>
          <ClientLayout>{children}</ClientLayout>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
