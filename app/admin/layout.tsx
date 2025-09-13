"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  UserCheck,
  Video,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Globe,
  ChevronDown,
  Sun,
  Moon,
  Rss,
  Shield,
  BarChart3,
  MessageSquare,
  Store,
} from "lucide-react"
import { Suspense } from "react"
import { useLanguage } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const navigation = [
  { name: "Tableau de bord", nameEn: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Utilisateurs", nameEn: "Users", href: "/admin/users", icon: Users },
  { name: "Contenu", nameEn: "Content", href: "/admin/content", icon: BookOpen },
  { name: "Mon Feed", nameEn: "My Feed", href: "/admin/feed", icon: Rss },
  { name: "Managers", nameEn: "Managers", href: "/admin/managers", icon: UserCheck },
  { name: "Sessions Live", nameEn: "Live Sessions", href: "/admin/sessions", icon: Video },
  { name: "Étudiants", nameEn: "Students", href: "/admin/students", icon: Users },
  { name: "Modération", nameEn: "Moderation", href: "/admin/moderation", icon: Shield },
  { name: "Analytics", nameEn: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Marketplace", nameEn: "Marketplace", href: "/admin/marketplace", icon: Store },
  { name: "Abonnements", nameEn: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
  { name: "Paramètres", nameEn: "Settings", href: "/admin/settings", icon: Settings },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()
  const { theme, setTheme } = useTheme()

  if (pathname === "/admin/login") {
    return <Suspense fallback={null}>{children}</Suspense>
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <Suspense fallback={null}>
      <div className="min-h-screen bg-background">
        {/* Mobile sidebar */}
        <div className={cn("fixed inset-0 z-50 lg:hidden", sidebarOpen ? "block" : "hidden")}>
          <div className="fixed inset-0 bg-black/80" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-card border-r border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-foreground">{t("TCF-TEF Admin", "TCF-TEF Admin")}</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <nav className="p-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{language === "fr" ? item.name : item.nameEn}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Desktop sidebar */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:block">
          <div className="flex flex-col h-full bg-card border-r border-gray-200 dark:border-gray-700">
            <div className="flex items-center p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">{t("Admin", "Admin")}</h2>
            </div>

            <nav className="flex-1 p-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{language === "fr" ? item.name : item.nameEn}</span>
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                variant="ghost"
                className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                <LogOut className="w-5 h-5 mr-3" />
                {t("Déconnexion", "Logout")}
              </Button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:pl-64">
          <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-muted-foreground hover:text-foreground"
                >
                  <Menu className="w-5 h-5" />
                </Button>

                {/* Search Bar */}
                <div className="hidden md:flex items-center bg-accent rounded-lg px-3 py-2 min-w-[300px]">
                  <Search className="w-4 h-4 mr-2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={t("Rechercher dans l'admin...", "Search admin...")}
                    className="bg-transparent outline-none flex-1 text-sm text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {/* Theme Toggle */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </Button>

                {/* Language Selector */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                      <Globe className="w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">{(language || "fr").toUpperCase()}</span>
                      <ChevronDown className="w-3 h-3 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-popover border-gray-200 dark:border-gray-700">
                    <DropdownMenuItem
                      onClick={() => setLanguage("fr")}
                      className="cursor-pointer text-popover-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      <span className="mr-2">🇫🇷</span>
                      Français
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setLanguage("en")}
                      className="cursor-pointer text-popover-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      <span className="mr-2">🇺🇸</span>
                      English
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Notifications */}
                <Link href="/admin/notifications">
                  <Button variant="ghost" size="sm" className="relative text-muted-foreground hover:text-foreground">
                    <Bell className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center">
                      <span className="text-white text-xs">3</span>
                    </span>
                  </Button>
                </Link>

                {/* Messages */}
                <Link href="/admin/messages">
                  <Button variant="ghost" size="sm" className="relative text-muted-foreground hover:text-foreground">
                    <MessageSquare className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full text-xs flex items-center justify-center">
                      <span className="text-white text-xs">5</span>
                    </span>
                  </Button>
                </Link>

                {/* Admin Profile */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-2">
                        <span className="text-xs text-white font-medium">A</span>
                      </div>
                      <span className="text-sm hidden sm:block">Admin</span>
                      <ChevronDown className="w-3 h-3 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-popover border-gray-200 dark:border-gray-700">
                    <DropdownMenuItem className="cursor-pointer text-popover-foreground hover:bg-accent hover:text-accent-foreground">
                      <Link href="/admin/profile" className="w-full">
                        {t("Mon profil", "My Profile")}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer text-popover-foreground hover:bg-accent hover:text-accent-foreground">
                      <Link href="/admin/settings" className="w-full">
                        {t("Paramètres", "Settings")}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      {t("Déconnexion", "Logout")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="bg-background">{children}</main>
        </div>
      </div>
    </Suspense>
  )
}