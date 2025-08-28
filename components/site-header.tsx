"use client"

import React, { useState, useEffect, useMemo, useCallback } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Bell, Flame, Moon, Search, Sun, UserRound, AlignJustify, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "@/components/theme-provider"
import { useLang } from "./language-provider"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useSession } from "@/components/use-session"

const SiteHeader = React.memo(function SiteHeader() {
  const { theme, setTheme } = useTheme()
  const { lang, setLang, t } = useLang()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, logout } = useSession()

  // Prevent hydration mismatch for theme
  useEffect(() => {
    setMounted(true)
  }, [])

  const links = useMemo(() => [
    { href: "/cours", label: t("nav.courses") },
    { href: "/tests", label: t("nav.tests") },
    { href: "/live", label: t("nav.live") },
    { href: "/favoris", label: t("nav.favorites") },
    { href: "/achievements", label: t("nav.achievements") },
    { href: "/download", label: t("nav.download", "Téléchargements", "Downloads") },
  ], [t])

  const isActive = useCallback((href: string) => pathname === href, [pathname])

  const cycleTheme = useCallback(() => {
    if (theme === "dark") {
      setTheme("light")
    } else {
      setTheme("dark")
    }
  }, [theme, setTheme])

  const getThemeIcon = useMemo(() => {
    return theme === "light" ? (
      <Sun className="h-5 w-5 transition-transform duration-200" />
    ) : (
      <Moon className="h-5 w-5 transition-transform duration-200" />
    )
  }, [theme])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-transform duration-200">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div 
          className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer" 
          aria-label="Home"
          onClick={() => {
            // Only navigate if not already on home or root
            if (pathname !== "/home" && pathname !== "/") {
              router.push("/home")
            }
          }}
        >
          <Flame className="h-6 w-6 text-[#2ECC71]" aria-hidden="true" />
          <span className="font-[var(--font-poppins)] font-semibold tracking-tight">TCF•TEF</span>
        </div>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm">
                      {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-2 py-1 rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive(l.href) ? "text-primary font-medium bg-primary/10" : "hover:text-primary hover:bg-accent"
                }`}
                prefetch={true}
              >
                {l.label}
              </Link>
            ))}
          <Link
            href="/abonnement"
            className={`px-2 py-1 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
              isActive("/abonnement") ? "text-primary font-medium bg-primary/10" : "hover:text-primary hover:bg-accent"
            }`}
          >
            Abonnement
          </Link>
          <Link
            href="/profil"
            className={`px-2 py-1 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
              isActive("/profil") ? "text-primary font-medium bg-primary/10" : "hover:text-primary hover:bg-accent"
            }`}
          >
            Profil
          </Link>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Mobile menu */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Menu" className="rounded-full">
                  <AlignJustify className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {links.map((l) => (
                  <DropdownMenuItem key={l.href} asChild>
                    <Link href={l.href} className={isActive(l.href) ? "bg-accent" : ""}>
                      {l.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Search */}
          <div className="relative hidden sm:block">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              className="rounded-full"
            >
              <Search className="h-5 w-5" />
            </Button>
            {searchOpen && (
              <div className="absolute right-0 top-12 w-72 p-2 rounded-lg border bg-popover shadow-lg">
                <Input
                  placeholder={lang === "fr" ? "Rechercher..." : "Search..."}
                  autoFocus
                  onBlur={() => setSearchOpen(false)}
                  className="h-9"
                />
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center border rounded-full overflow-hidden">
            <button
              aria-label="French"
              className={`px-3 py-1 text-xs transition-colors flex items-center gap-1 ${
                lang === "fr" ? "bg-primary text-primary-foreground" : "hover:bg-accent"
              }`}
              onClick={() => setLang("fr")}
            >
              <Globe className="h-3 w-3" />
              FR
            </button>
            <button
              aria-label="English"
              className={`px-3 py-1 text-xs transition-colors flex items-center gap-1 ${
                lang === "en" ? "bg-primary text-primary-foreground" : "hover:bg-accent"
              }`}
              onClick={() => setLang("en")}
            >
              <Globe className="h-3 w-3" />
              EN
            </button>
          </div>

          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Switch theme (current: ${theme})`}
            onClick={cycleTheme}
            className="rounded-full"
            disabled={!mounted}
          >
            {mounted && getThemeIcon}
          </Button>

          {/* Notifications link */}
          <Link href="/notifications" aria-label="Notifications" className="relative">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-primary text-primary-foreground p-0 text-[10px] flex items-center justify-center">
                3
              </Badge>
            </Button>
          </Link>

          {/* Auth buttons / Logout */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="h-9"
                onClick={() => {
                  logout()
                  router.replace("/connexion")
                }}
              >
                {lang === "fr" ? "Déconnexion" : "Logout"}
              </Button>
            </div>
          ) : (
            <>
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/connexion">
                  <Button variant="outline" className="h-9 bg-transparent">
                    {t("auth.login")}
                  </Button>
                </Link>
                <Link href="/inscription">
                  <Button className="h-9 bg-[#2ECC71] hover:bg-[#2ECC71]/90 text-black">{t("auth.signup")}</Button>
                </Link>
              </div>
              <Link href="/connexion" className="sm:hidden" aria-label="Account">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <UserRound className="h-5 w-5" />
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
})

SiteHeader.displayName = 'SiteHeader'

export default SiteHeader
