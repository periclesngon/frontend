"use client"

import type React from "react"

import { useState } from "react"
import { Eye, EyeOff, Shield, Globe, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const { theme, setTheme } = useTheme()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (username === "admin" && password === "123456") {
      setTimeout(() => {
        setIsLoading(false)
        window.location.href = "/admin"
      }, 500)
    } else {
      setIsLoading(false)
      alert(t("Identifiants incorrects", "Invalid credentials"))
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Theme and Language Controls */}
      <div className="fixed top-4 right-4 flex items-center space-x-2 z-10">
        <Button variant="ghost" size="sm" onClick={toggleTheme} className="text-muted-foreground hover:text-foreground">
          {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Globe className="w-4 h-4 mr-1" />
              <span className="text-xs font-medium">{(language || "fr").toUpperCase()}</span>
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
      </div>

      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">{t("admin.login.title", "Admin Login")}</h1>
            <p className="text-muted-foreground">{t("admin.login.subtitle", "Access the administration panel")}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t("admin.login.username", "Username")}
              </label>
              <Input
                type="text"
                placeholder={t("Entrez votre nom d'utilisateur", "Enter your username")}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-input border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("auth.password", "Password")}</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder={t("Entrez votre mot de passe", "Enter your password")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-input border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-xl transition-all duration-200 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                  <span>{t("Connexion...", "Signing in...")}</span>
                </div>
              ) : (
                t("admin.login.signin", "Sign in")
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              {t("Besoin d'aide ? Contactez le support technique", "Need help? Contact technical support")}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
