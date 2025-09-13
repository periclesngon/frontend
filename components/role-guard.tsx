"use client"

import { ReactNode, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface RoleGuardProps {
  allowedRoles: string[]
  currentRole?: string
  children: ReactNode
}

export default function RoleGuard({ allowedRoles, currentRole, children }: RoleGuardProps) {
  const router = useRouter()
  const [userRole, setUserRole] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Always set a timeout to prevent infinite loading
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    // Try to get role from localStorage, but don't wait for it
    if (typeof window !== "undefined") {
      try {
        const storedRole = localStorage.getItem("managerRole")
        const roleToUse = currentRole || storedRole || "junior"
        setUserRole(roleToUse)
        setIsLoading(false)
        clearTimeout(timeout)
      } catch (error) {
        console.error("Error accessing localStorage:", error)
        setUserRole("junior")
        setIsLoading(false)
        clearTimeout(timeout)
      }
    } else {
      // Server-side rendering
      setUserRole(currentRole || "junior")
      setIsLoading(false)
      clearTimeout(timeout)
    }

    return () => clearTimeout(timeout)
  }, [currentRole])

  // Show loading for a short time
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    )
  }

  // Check if user role is allowed
  if (!userRole || !allowedRoles.includes(userRole)) {
    // Redirect to unauthorized page
    router.replace("/unauthorized")
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Redirecting...</div>
      </div>
    )
  }

  return <>{children}</>
}
