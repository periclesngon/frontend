"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function AdminAudioSimulatorPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect admin to manager audio simulator page
    router.replace("/manager/content/audio-simulator")
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-2">Redirection en cours...</h2>
        <p className="text-muted-foreground">Accès au simulateur audio</p>
      </div>
    </div>
  )
}
