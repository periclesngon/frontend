"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

export type DemoUser = {
  username: string
  email: string
  name?: string
  role?: "user" | "manager_junior" | "manager_senior" | "admin"
}

const STORAGE_KEY = "demoSession"

export function getStoredSession(): DemoUser | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as DemoUser
  } catch {
    return null
  }
}

export function setStoredSession(user: DemoUser | null) {
  if (typeof window === "undefined") return
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {}
}

export function useSession() {
  const [user, setUser] = useState<DemoUser | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Only run on client side
    if (typeof window !== "undefined") {
      setUser(getStoredSession())
      setReady(true)
    }
  }, [])

  const login = useCallback((u: DemoUser) => {
    setStoredSession(u)
    setUser(u)
  }, [])

  const logout = useCallback(() => {
    setStoredSession(null)
    setUser(null)
  }, [])

  const isAuthenticated = !!user

  const value = useMemo(() => ({ user, ready, isAuthenticated, login, logout }), [user, ready, login, logout])
  return value
}

