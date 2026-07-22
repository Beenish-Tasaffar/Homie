"use client"

import Link from "next/link"
import { useState } from "react"
import { setAuthSession } from "@/lib/auth"
import { setUserData } from "@/lib/user-data"

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const handleRegister = () => {
    const userId = crypto.randomUUID()
    setAuthSession({
      userId,
      displayName: name.trim() || "Homie Friend",
      email: email.trim() || undefined,
      signedInAt: new Date().toISOString(),
    })
    setUserData({ userId, memories: [], theme: "blush" })
    window.location.href = "/"
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Create profile</p>
        <h1>Set up your local Homie space</h1>
        <p>This creates a browser-only profile. No backend needed.</p>
        <label>
          Display name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button onClick={handleRegister}>Create profile</button>
        <Link href="/login">Already have a local session?</Link>
      </section>
    </main>
  )
}
