"use client"

import withAuthClient from "@/components/with-auth-client"

function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export default withAuthClient(Layout)

