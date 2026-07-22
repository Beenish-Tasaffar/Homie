import { readStorage, removeStorage, writeStorage } from "./storage"

const USER_DATA_KEY = "homie:user-data"

export type MemoryEntry = {
  id: string
  text: string
  emotion?: string
  people?: string[]
  tags?: string[]
  createdAt: string
}

export type UserData = {
  userId: string
  theme?: string
  memories: MemoryEntry[]
}

const fallbackUserData: UserData = {
  userId: "local-user",
  memories: [],
}

export function getUserData() {
  return readStorage<UserData>(USER_DATA_KEY, fallbackUserData)
}

export function setUserData(data: UserData) {
  writeStorage(USER_DATA_KEY, data)
}

export function clearUserData() {
  removeStorage(USER_DATA_KEY)
}

export function addMemory(entry: MemoryEntry) {
  const current = getUserData()
  const next = {
    ...current,
    memories: [entry, ...current.memories],
  }

  setUserData(next)
  return next
}

export function updateTheme(theme: string) {
  const current = getUserData()
  const next = {
    ...current,
    theme,
  }

  setUserData(next)
  return next
}
