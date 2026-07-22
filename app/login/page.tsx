"use client"

import Link from "next/link"
import { useState } from "react"
import { setAuthSession } from "@/lib/auth"

export default function LoginPage() {
  const [name, setName] = useState("Homie Friend")
  const [email, setEmail] = useState("")

  const handleLogin = () => {
    setAuthSession({
      userId: crypto.randomUUID(),
      displayName: name.trim() || "Homie Friend",
      email: email.trim() || undefined,
      signedInAt: new Date().toISOString(),
    })
    window.location.href = "/"
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in locally</h1>
        <p>Nothing leaves your browser. This stores a local session only.</p>
        <label>
          Display name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button onClick={handleLogin}>Continue to Homie</button>
        <Link href="/register">Need a profile instead?</Link>
      </section>
    </main>
  )
}
