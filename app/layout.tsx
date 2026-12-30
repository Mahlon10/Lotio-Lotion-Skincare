import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
// <CHANGE> Added Space Grotesk font for the display text
const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })

export const metadata: Metadata = {
  // <CHANGE> Updated metadata for the glow.co skincare brand
  title: "Lotio Lotion",
  description:
    "High-performance botanical formulas designed for your skin barrier. 100% Vegan, Cruelty-free, and radically transparent.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/fav.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/fav.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/ap.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
