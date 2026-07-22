"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
  Bell,
  Calendar,
  Heart,
  Mic,
  MessageCircle,
  Search,
  Shield,
  Sparkles,
  Send,
  Wand2,
} from "lucide-react"
import HomieBear from "@/components/homie-bear"
import { getAuthSession, setAuthSession } from "@/lib/auth"
import { addMemory, getUserData } from "@/lib/user-data"

const sampleMemories = [
  { id: "1", text: "Felt calm after a rainy walk.", emotion: "calm", createdAt: "Today" },
  { id: "2", text: "Talked with Mom about dinner plans.", emotion: "warm", createdAt: "Yesterday" },
  { id: "3", text: "Ate tea and cookies while journaling.", emotion: "soft", createdAt: "2 days ago" },
]

const moodCards = [
  { title: "Calm", note: "Slow breathing, soft lighting, quiet day.", tone: "calm" },
  { title: "Warm", note: "Connection, kindness, and a little comfort.", tone: "warm" },
  { title: "Open", note: "Good for voice notes, reflection, and check-ins.", tone: "open" },
]

const voiceSamples = [
  "I felt a little overwhelmed today but I am okay.",
  "I had a gentle conversation and it made me feel warm.",
  "I want to remember this quiet moment before bed.",
]

function buildHomieReply(text: string) {
  const lowered = text.toLowerCase()

  if (/(sad|lonely|overwhelm|anxious|stressed|tired)/.test(lowered)) {
    return "That sounds heavy. Stay close to the gentle parts of today, and try one small restful thing."
  }

  if (/(happy|calm|warm|good|grateful|love|lovely)/.test(lowered)) {
    return "I can feel the softness in that. Keep this moment nearby so you can return to it later."
  }

  if (/(memory|remember|forget|recall|note)/.test(lowered)) {
    return "I saved it as a memory so it can stay with you on this device."
  }

  return "I am here with you. I saved that locally so you can come back to it later."
}

function parseMemoryDate(value: string) {
  const normalized = value.toLowerCase()

  if (normalized.includes("today")) return new Date()
  if (normalized.includes("yesterday")) return new Date(Date.now() - 86400000)
  if (normalized.includes("2 days")) return new Date(Date.now() - 2 * 86400000)

  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed
}

function isRecent(value: string) {
  const diff = Date.now() - parseMemoryDate(value).getTime()
  return diff <= 3 * 86400000
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  const [session, setSession] = useState(getAuthSession())
  const [memoryText, setMemoryText] = useState("")
  const [chatText, setChatText] = useState("")
  const [chatLog, setChatLog] = useState([
    { role: "Homie", text: "Hi. Tell me what is on your mind today." },
  ])
  const [dataVersion, setDataVersion] = useState(0)
  const [emotionFilter, setEmotionFilter] = useState("all")
  const [timeFilter, setTimeFilter] = useState("all")

  useEffect(() => {
    setMounted(true)
  }, [])

  const memories = useMemo(() => {
    const data = getUserData()
    return data.memories.length ? data.memories : sampleMemories
  }, [dataVersion])

  const filteredMemories = useMemo(() => {
    return memories.filter((memory) => {
      const emotionMatches =
        emotionFilter === "all" ||
        (memory.emotion ?? "").toLowerCase() === emotionFilter
      const timeMatches =
        timeFilter === "all" ||
        (timeFilter === "recent" ? isRecent(memory.createdAt) : !isRecent(memory.createdAt))

      return emotionMatches && timeMatches
    })
  }, [emotionFilter, memories, timeFilter])

  const handleQuickSave = () => {
    if (!memoryText.trim()) return
    addMemory({
      id: crypto.randomUUID(),
      text: memoryText.trim(),
      emotion: "thoughtful",
      createdAt: new Date().toISOString(),
    })
    setMemoryText("")
    setDataVersion((value) => value + 1)
  }

  const handleChatSend = () => {
    const text = chatText.trim()
    if (!text) return

    setChatLog((current) => [
      ...current,
      { role: "You", text },
      {
        role: "Homie",
        text: buildHomieReply(text),
      },
    ])
    addMemory({
      id: crypto.randomUUID(),
      text,
      emotion: "chat",
      createdAt: new Date().toISOString(),
    })
    setChatText("")
    setDataVersion((value) => value + 1)
  }

  const handleVoiceCapture = () => {
    const transcript = voiceSamples[Math.floor(Math.random() * voiceSamples.length)]
    setChatText(transcript)
    setChatLog((current) => [
      ...current,
      {
        role: "Homie",
        text: "Voice note captured locally. You can edit the transcript before sending it.",
      },
    ])
  }

  const handleDemoLogin = () => {
    const nextSession = {
      userId: crypto.randomUUID(),
      displayName: "Homie Friend",
      signedInAt: new Date().toISOString(),
    }
    setAuthSession(nextSession)
    setSession(nextSession)
  }

  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Homie companion</p>
          <h1>Your soft place for moods, memories, and little daily check-ins.</h1>
          <p className="lede">
            Browser-persisted, zero-config, and ready to deploy instantly. Homie
            keeps your memories local to this device while the teddy bear stays
            close on every screen.
          </p>

          <div className="actions">
            <Link className="primary" href="/register">
              Create local profile
            </Link>
            <Link className="secondary" href="/settings">
              Open settings
            </Link>
          </div>

          <div className="status-row">
            <span><Shield size={16} /> Local-only storage</span>
            <span><Sparkles size={16} /> Teddy-bear interface</span>
            <span><Mic size={16} /> Voice-friendly screens</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-card">
            <HomieBear className="bear" />
            <div className="art-badge">
              <Wand2 size={16} />
              Homie is listening
            </div>
          </div>
        </div>
      </section>

      <section className="grid">
        <article className="panel">
          <div className="panel-head">
            <h2>Today</h2>
            <Link href="/music">Music lounge</Link>
          </div>
          <div className="stack">
            <div className="metric">
              <Heart size={18} />
              <div>
                <strong>{mounted && session ? session.displayName : "Guest"}</strong>
                <p>{mounted && session ? "Saved locally on this browser" : "Not signed in yet"}</p>
              </div>
            </div>
            <div className="metric">
              <Bell size={18} />
              <div>
                <strong>{memories.length}</strong>
                <p>memories available in the timeline</p>
              </div>
            </div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2>Quick memory</h2>
            <Search size={18} />
          </div>
          <textarea
            value={memoryText}
            onChange={(event) => setMemoryText(event.target.value)}
            placeholder="Write a small moment, thought, or feeling..."
          />
          <button onClick={handleQuickSave}>Save to this device</button>
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2>Mood cards</h2>
            <Sparkles size={18} />
          </div>
          <div className="mood-grid">
            {moodCards.map((card, index) => (
              <div key={card.title} className={`mood-card mood-${card.tone}`} style={{ animationDelay: `${index * 120}ms` }}>
                <strong>{card.title}</strong>
                <p>{card.note}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2>Chat with Homie</h2>
            <MessageCircle size={18} />
          </div>
          <div className="chat-log">
            {chatLog.map((entry, index) => (
              <div key={`${entry.role}-${index}`} className={`chat-bubble ${entry.role === "You" ? "from-user" : "from-homie"}`}>
                <strong>{entry.role}</strong>
                <p>{entry.text}</p>
              </div>
            ))}
          </div>
          <div className="chat-composer">
            <textarea
              value={chatText}
              onChange={(event) => setChatText(event.target.value)}
              placeholder="Say something to Homie..."
            />
            <div className="composer-actions">
              <button onClick={handleChatSend}>
                <Send size={16} />
                Send
              </button>
              <button
                type="button"
                onClick={handleVoiceCapture}
              >
                <Mic size={16} />
                Capture voice
              </button>
            </div>
          </div>
        </article>

        <article className="panel wide">
          <div className="panel-head">
            <h2>Memory timeline</h2>
            <div className="timeline-tools">
              <Link href="/settings">Themes</Link>
              <button type="button" onClick={() => setEmotionFilter("all")} className={emotionFilter === "all" ? "chip active-chip" : "chip"}>
                All moods
              </button>
              <button type="button" onClick={() => setEmotionFilter("calm")} className={emotionFilter === "calm" ? "chip active-chip" : "chip"}>
                Calm
              </button>
              <button type="button" onClick={() => setEmotionFilter("warm")} className={emotionFilter === "warm" ? "chip active-chip" : "chip"}>
                Warm
              </button>
              <button type="button" onClick={() => setEmotionFilter("chat")} className={emotionFilter === "chat" ? "chip active-chip" : "chip"}>
                Chat
              </button>
              <button type="button" onClick={() => setTimeFilter("all")} className={timeFilter === "all" ? "chip active-chip" : "chip"}>
                All time
              </button>
              <button type="button" onClick={() => setTimeFilter("recent")} className={timeFilter === "recent" ? "chip active-chip" : "chip"}>
                Recent
              </button>
              <button type="button" onClick={() => setTimeFilter("older")} className={timeFilter === "older" ? "chip active-chip" : "chip"}>
                Older
              </button>
            </div>
          </div>
          <div className="timeline">
            {filteredMemories.slice(0, 6).map((memory, index) => (
              <div key={memory.id} className="timeline-item" style={{ animationDelay: `${index * 80}ms` }}>
                <span className="dot" />
                <div>
                  <strong>{memory.emotion ?? "memory"}</strong>
                  <p>{memory.text}</p>
                  <small>{memory.createdAt}</small>
                </div>
              </div>
            ))}
            {filteredMemories.length === 0 ? (
              <div className="timeline-empty">
                <Calendar size={18} />
                <p>No memories match the current filters.</p>
              </div>
            ) : null}
          </div>
        </article>
      </section>

      <section className="footer-bar">
        <button onClick={handleDemoLogin}>Demo local sign-in</button>
        <span>Everything on this screen persists with `localStorage`.</span>
      </section>
    </main>
  )
}
