"use client"

import HomePage from "../page"
import withAuthClient from "@/components/with-auth-client"

const ProtectedHome = withAuthClient(HomePage)

export default ProtectedHome

