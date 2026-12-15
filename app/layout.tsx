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
  title: "Priti Rathore | Software Engineer & Agentic AI Engineer",
  description:
    "Portfolio of Priti Rathore, a software engineer and Graduate Apprentice at ISRO, specializing in React.js, Node.js, MongoDB, and modern full-stack systems.",
  keywords: [
    "Priti Rathore",
    "Software Engineer",
    "Agentic AI Engineer",
    "Full Stack Developer",
    "React.js",
    "Node.js",
    "JavaScript",
    "MongoDB",
    "PostgreSQL",
    "ISRO",
  ],
  authors: [{ name: "Priti Rathore" }],
  creator: "Priti Rathore",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://priti-rathore.dev",
    title: "Priti Rathore | Software Engineer & Agentic AI Engineer",
    description:
      "Portfolio of Priti Rathore, a full-stack developer and Graduate Apprentice at ISRO. Specializing in React.js, Node.js, MongoDB, and modern web technologies.",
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
    title: "Priti Rathore | Software Engineer & Agentic AI Engineer",
    description:
      "Portfolio of Priti Rathore, a full-stack developer and Graduate Apprentice at ISRO. Specializing in React.js, Node.js, MongoDB, and modern web technologies.",
    creator: "@maskeynihal",
    images: ["/favicon.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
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
