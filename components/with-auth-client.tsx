"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/components/use-session"

export default function withAuthClient<P>(Component: (props: P) => JSX.Element) {
  return function Wrapped(props: P) {
    const { isAuthenticated, ready } = useSession()
    const router = useRouter()

    useEffect(() => {
      if (!ready) return
      if (!isAuthenticated) {
        router.replace("/connexion")
      }
    }, [ready, isAuthenticated, router])

    if (!ready) return null
    return <Component {...props} />
  }
}

