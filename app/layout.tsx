import type { Metadata } from "next"
import "./globals.css"
import ThemeSync from "./theme-sync"

export const metadata: Metadata = {
  title: "Homie",
  description: "A warm teddy-bear companion for memories, moods, and voice chat.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeSync />
        {children}
      </body>
    </html>
  )
}
