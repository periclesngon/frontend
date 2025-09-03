"use client"

import type React from "react"
import { useLang } from "@/components/language-provider"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff } from "lucide-react"

export default function SignupPage() {
  const { lang } = useLang()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })

  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const handleGoogleSignup = () => {
    console.log("Google signup")
  }

  const handleAppleSignup = () => {
    console.log("Apple signup")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
      <main className="min-h-screen flex items-center justify-center px-4 py-10 bg-background">
        <div className="w-full max-w-md">
          <Card className="bg-card border-gray-200 dark:border-gray-700 shadow-xl backdrop-blur-sm">
            <CardHeader className="text-center pb-6 space-y-2">
              <CardTitle className="text-3xl font-bold text-foreground">
                {t("Créer un compte", "Create account")}
              </CardTitle>
              <p className="text-muted-foreground text-base">
                {t("Rejoignez TCF-TEF pour commencer", "Join TCF-TEF to get started")}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-3">
                <Button
                  onClick={handleGoogleSignup}
                  variant="outline"
                  className="h-12 border-gray-200 dark:border-gray-700 hover:bg-accent hover:border-[#007BFF] focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 focus:outline-none transition-all duration-200 group bg-transparent"
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </Button>

                <Button
                  onClick={handleAppleSignup}
                  variant="outline"
                  className="h-12 border-gray-200 dark:border-gray-700 hover:bg-accent hover:border-[#007BFF] focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 focus:outline-none transition-all duration-200 group bg-transparent"
                >
                  <svg
                    className="w-5 h-5 group-hover:scale-110 transition-transform"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                </Button>

                <Button
                  variant="outline"
                  className="h-12 border-gray-200 dark:border-gray-700 hover:bg-accent hover:border-[#007BFF] focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 focus:outline-none transition-all duration-200 group bg-transparent"
                >
                  <svg
                    className="w-5 h-5 group-hover:scale-110 transition-transform"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-700" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card text-muted-foreground font-medium">{t("Ou", "Or")}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">
                    {t("Nom complet", "Full name")}
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t("Votre nom", "Your name")}
                    className="h-12 bg-background border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-[#007BFF] focus:ring-[#007BFF]/20 transition-all duration-200"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="m@exemple.com"
                    className="h-12 bg-background border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-[#007BFF] focus:ring-[#007BFF]/20 transition-all duration-200"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground font-medium">
                    {t("Mot de passe", "Password")}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="h-12 pr-12 bg-background border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-[#007BFF] focus:ring-[#007BFF]/20 transition-all duration-200"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-foreground font-medium">
                    {t("Confirmer le mot de passe", "Confirm password")}
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="h-12 pr-12 bg-background border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground focus:border-[#007BFF] focus:ring-[#007BFF]/20 transition-all duration-200"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </Button>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={formData.acceptTerms}
                    onCheckedChange={(checked) => setFormData({ ...formData, acceptTerms: checked as boolean })}
                    className="border-gray-200 dark:border-gray-700 data-[state=checked]:bg-[#2ECC71] data-[state=checked]:border-[#2ECC71] mt-0.5"
                  />
                  <Label htmlFor="terms" className="text-sm text-muted-foreground leading-5 cursor-pointer">
                    {t(
                      "J'accepte les conditions d'utilisation et la politique de confidentialité",
                      "I agree to the Terms of Service and Privacy Policy",
                    )}
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={!formData.acceptTerms}
                  className="w-full h-12 bg-[#2ECC71] hover:bg-[#27AE60] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t("Créer un compte", "Create account")}
                </Button>
              </form>

              <p className="text-center text-sm text-muted-foreground">
                {t("Déjà un compte ?", "Already have an account?")}{" "}
                <Link href="/connexion" className="text-[#007BFF] hover:text-[#0056b3] font-semibold transition-colors">
                  {t("Se connecter", "Sign in")}
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
  )
}
