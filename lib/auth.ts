import { readStorage, removeStorage, writeStorage } from "./storage"

const AUTH_KEY = "homie:auth"

export type AuthSession = {
  userId: string
  displayName: string
  email?: string
  signedInAt: string
}

export function getAuthSession() {
  return readStorage<AuthSession | null>(AUTH_KEY, null)
}

export function setAuthSession(session: AuthSession) {
  writeStorage(AUTH_KEY, session)
}

export function clearAuthSession() {
  removeStorage(AUTH_KEY)
}

export function isSignedIn() {
  return Boolean(getAuthSession())
}
