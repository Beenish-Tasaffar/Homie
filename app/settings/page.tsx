"use client"

import Link from "next/link"
import { useState } from "react"
import { clearAuthSession } from "@/lib/auth"
import { clearUserData, getUserData, updateTheme } from "@/lib/user-data"

const themes = [
  { key: "blush", label: "Pink Blossom" },
  { key: "rose", label: "Rose Glow" },
  { key: "pearl", label: "Pearl White" },
]

export default function SettingsPage() {
  const [theme, setTheme] = useState(getUserData().theme ?? "blush")

  const selectTheme = (key: string) => {
    setTheme(key)
    updateTheme(key)
    document.documentElement.dataset.theme = key
  }

  const resetLocalData = () => {
    clearAuthSession()
    clearUserData()
    window.location.href = "/"
  }

  return (
    <main className="page">
      <header>
        <div>
          <p className="eyebrow">Settings</p>
          <h1>Appearance and local data</h1>
        </div>
        <Link href="/">Back home</Link>
      </header>

      <section className="cards">
        <article className="card">
          <h2>Theme</h2>
          <p>Pick the tone you want Homie to feel like on this device.</p>
          <div className="theme-row">
            {themes.map((option) => (
              <button
                key={option.key}
                className={`pill ${theme === option.key ? "active-pill" : ""}`}
                onClick={() => selectTheme(option.key)}
              >
                {option.label}
                <span className="theme-swatch" />
              </button>
            ))}
          </div>
        </article>

        <article className="card">
          <h2>Local storage</h2>
          <p>Everything below only affects this browser profile.</p>
          <button onClick={resetLocalData}>Clear local auth and memories</button>
        </article>
      </section>
    </main>
  )
}
