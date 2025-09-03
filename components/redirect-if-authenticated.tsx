"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/components/use-session"

interface RedirectIfAuthenticatedProps {
  children: React.ReactNode
  redirectTo?: string
}

export default function RedirectIfAuthenticated({ 
  children, 
  redirectTo = "/home" 
}: RedirectIfAuthenticatedProps) {
  const { isAuthenticated, ready, user } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (!ready) return
    
    if (isAuthenticated && user) {
      // Redirect based on user role
      switch (user.role) {
        case "admin":
          router.replace("/admin")
          break
        case "manager_senior":
          router.replace("/manager")
          break
        case "manager_junior":
          router.replace("/junior-manager")
          break
        default:
          router.replace(redirectTo)
          break
      }
    }
  }, [ready, isAuthenticated, user, router, redirectTo])

  // Show loading state while checking authentication
  if (!ready) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  // If authenticated, don't render children (redirect is happening)
  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Not authenticated, render the welcome page
  return <>{children}</>
}
