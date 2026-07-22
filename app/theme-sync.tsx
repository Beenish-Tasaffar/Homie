"use client"

import { useEffect } from "react"
import { getUserData } from "@/lib/user-data"

const themeMap: Record<string, string> = {
  blush: "blush",
  rose: "rose",
  pearl: "pearl",
}

export default function ThemeSync() {
  useEffect(() => {
    const applyTheme = () => {
      const theme = themeMap[getUserData().theme ?? "blush"] ?? "blush"
      document.documentElement.dataset.theme = theme
    }

    applyTheme()
    window.addEventListener("storage", applyTheme)
    return () => window.removeEventListener("storage", applyTheme)
  }, [])

  return null
}
