export function isBrowser() {
  return typeof window !== "undefined"
}

export function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback

  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T) {
  if (!isBrowser()) return

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Keep the app usable if storage quota or serialization fails.
  }
}

export function removeStorage(key: string) {
  if (!isBrowser()) return

  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore storage removal failures.
  }
}
