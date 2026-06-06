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
  title: "Priti Rathore | Full Stack Developer & ISRO Graduate Apprentice",
  description:
    "Portfolio of Priti Rathore, a full-stack developer and Graduate Apprentice at ISRO. Specializing in React.js, Node.js, MongoDB, and modern web technologies.",
  keywords: [
    "Priti Rathore",
    "Software Engineer",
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
    title: "Priti Rathore | Full Stack Developer & ISRO Graduate Apprentice",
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
    title: "Priti Rathore | Full Stack Developer & ISRO Graduate Apprentice",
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
            font-family: var(--font-mono);
          }
        `}</style>
      </head>
      <body className={cn("min-h-screen bg-background font-mono antialiased", fontSans.variable)}>
        <Suspense>
          <ClientLayout>{children}</ClientLayout>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
