"use client"

import Link from "next/link"
import { useState } from "react"

const tracks = [
  { hz: "432Hz", title: "Soft Reset", mood: "calm" },
  { hz: "528Hz", title: "Heart Warmth", mood: "uplifting" },
  { hz: "639Hz", title: "Gentle Connection", mood: "soft" },
]

export default function MusicPage() {
  const [active, setActive] = useState(tracks[0])

  return (
    <main className="page">
      <header>
        <div>
          <p className="eyebrow">Music lounge</p>
          <h1>Healing frequency player</h1>
        </div>
        <Link href="/">Back home</Link>
      </header>

      <section className="cards">
        <article className="card">
          <h2>Now playing</h2>
          <p>
            {active.title} {active.hz} for a {active.mood} mood.
          </p>
          <div className="playlist">
            {tracks.map((track) => (
              <button
                key={track.hz}
                className="track"
                onClick={() => setActive(track)}
              >
                <span>
                  <strong>{track.hz}</strong> {track.title}
                </span>
                <span>{track.mood}</span>
              </button>
            ))}
          </div>
        </article>

        <article className="card">
          <h2>Listening note</h2>
          <p>This page is intentionally simple. It can later be wired to real audio playback or streaming.</p>
        </article>
      </section>
    </main>
  )
}
