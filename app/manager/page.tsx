"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Shield, Eye, EyeOff, AlertCircle, Sun, Moon, Globe } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useLanguage } from "@/components/language-provider"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ManagerLoginPage() {
  const [selectedRole, setSelectedRole] = useState<"junior" | "senior" | null>(null)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({})
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setFieldErrors({})
    setIsLoading(true)

    const newFieldErrors: { username?: string; password?: string } = {}

    if (!username.trim()) {
      newFieldErrors.username = t("manager.login.usernameRequired", "Nom d'utilisateur requis")
    }

    if (!password.trim()) {
      newFieldErrors.password = t("manager.login.passwordRequired", "Mot de passe requis")
    }

    if (Object.keys(newFieldErrors).length > 0) {
      setFieldErrors(newFieldErrors)
      setIsLoading(false)
      return
    }

    const credentials = {
      junior: { username: "pepe", password: "123456" },
      senior: { username: "pepe01", password: "123456" },
    }

    if (!selectedRole) {
      setError(t("manager.login.selectRole", "Sélectionnez votre rôle"))
      setIsLoading(false)
      return
    }

    const validCredentials = credentials[selectedRole]

    if (username === validCredentials.username && password === validCredentials.password) {
      try {
        localStorage.setItem("managerRole", selectedRole)
      } catch (e) {
        console.error("Failed to save manager role:", e)
      }
      router.push("/manager/dashboard")
    } else {
      setError(t("manager.login.incorrectCredentials", "Identifiants incorrects pour ce rôle"))
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/50 to-background flex items-center justify-center p-4">
      <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
        {/* Theme Toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="bg-card/80 backdrop-blur-sm border-gray-200 dark:border-gray-700">
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-gray-200 dark:border-gray-700">
            <DropdownMenuItem onClick={() => setTheme("light")} className="text-foreground hover:bg-muted">
              {t("theme.light", "Light")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")} className="text-foreground hover:bg-muted">
              {t("theme.dark", "Dark")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Language Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="bg-card/80 backdrop-blur-sm border-gray-200 dark:border-gray-700">
              <Globe className="w-4 h-4 mr-2" />
              <span className="text-xs font-medium">{(language || "fr").toUpperCase()}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-gray-200 dark:border-gray-700">
            <DropdownMenuItem onClick={() => setLanguage("fr")} className="text-foreground hover:bg-muted">
              Français
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("en")} className="text-foreground hover:bg-muted">
              English
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20" />

      <Card className="w-full max-w-md bg-card/80 border-gray-200 dark:border-gray-700 backdrop-blur-sm relative z-10 shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {t("manager.login.title", "Connexion Manager")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("manager.login.subtitle", "Accédez à votre espace de gestion")}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Role Selection */}
          <div className="space-y-3">
            <Label className="text-foreground font-medium">
              {t("manager.login.selectRole", "Sélectionnez votre rôle")}
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole("junior")}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedRole === "junior"
                    ? "border-green-500 bg-green-500/10"
                    : "border-gray-200 dark:border-gray-700 bg-muted/50 hover:border-muted-foreground/50"
                }`}
              >
                <User
                  className={`w-6 h-6 mx-auto mb-2 ${selectedRole === "junior" ? "text-green-400" : "text-muted-foreground"}`}
                />
                <div className="text-sm font-medium text-foreground">{t("manager.role.junior", "Manager Junior")}</div>
                <Badge variant="secondary" className="mt-1 text-xs bg-green-500/20 text-green-400">
                  A1-B1
                </Badge>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("senior")}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedRole === "senior"
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-gray-200 dark:border-gray-700 bg-muted/50 hover:border-muted-foreground/50"
                }`}
              >
                <Shield
                  className={`w-6 h-6 mx-auto mb-2 ${selectedRole === "senior" ? "text-purple-400" : "text-muted-foreground"}`}
                />
                <div className="text-sm font-medium text-foreground">{t("manager.role.senior", "Manager Senior")}</div>
                <Badge variant="secondary" className="mt-1 text-xs bg-purple-500/20 text-purple-400">
                  A1-C2
                </Badge>
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="username" className="text-foreground">
                {t("manager.login.username", "Nom d'utilisateur")}
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value)
                  if (fieldErrors.username) {
                    setFieldErrors((prev) => ({ ...prev, username: undefined }))
                  }
                }}
                placeholder={t("manager.login.usernamePlaceholder", "Entrez votre nom d'utilisateur")}
                className={`bg-input border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-ring ${
                  fieldErrors.username ? "border-destructive focus:border-destructive" : ""
                }`}
              />
              {fieldErrors.username && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="w-3 h-3" />
                  <span>{fieldErrors.username}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                {t("manager.login.password", "Mot de passe")}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: undefined }))
                    }
                  }}
                  placeholder={t("manager.login.passwordPlaceholder", "Entrez votre mot de passe")}
                  className={`bg-input border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-ring pr-10 ${
                    fieldErrors.password ? "border-destructive focus:border-destructive" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="w-3 h-3" />
                  <span>{fieldErrors.password}</span>
                </div>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <span className="text-destructive text-sm">{error}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={!selectedRole || isLoading}
              className={`w-full py-3 font-medium transition-all duration-200 ${
                selectedRole === "junior"
                  ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                  : selectedRole === "senior"
                    ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
                    : "bg-muted text-muted-foreground"
              } disabled:opacity-50`}
            >
              {isLoading
                ? t("manager.login.signingin", "Connexion en cours...")
                : t("manager.login.signin", "Se connecter")}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              {t("manager.login.needHelp", "Besoin d'aide ? Contactez l'administrateur")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
