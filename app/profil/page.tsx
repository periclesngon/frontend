"use client"

import { useState, useEffect } from "react"
import PageShell from "@/components/page-shell"
import FreeTrialTeaser from "@/components/free-trial-teaser"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent } from "@/components/ui/card"
import { useLang } from "@/components/language-provider"
import { User, Mail, Bell, Target, Award, BarChart3, Settings, Camera, Download, Eye, Calendar } from "lucide-react"
import Link from "next/link"
import { useSession } from "@/components/use-session"

export default function ProfilePage() {
  const { lang } = useLang()
  const { user } = useSession()
  const [subscriptionHistory, setSubscriptionHistory] = useState<any[]>([])

  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const trialActive = false
  const trialRemaining = "0h 0m"
  const userStats = {
    testsCompleted: 0,
    averageScore: 0,
    currentStreak: 0,
    totalStudyTime: "0h 0m",
    level: "A1",
    achievements: 0,
  }

  useEffect(() => {
    // Load subscription history from localStorage
    const history = JSON.parse(localStorage.getItem("subscriptionHistory") || "[]")
    setSubscriptionHistory(history)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Expired":
        return "bg-red-100 text-red-800"
      case "Cancelled":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const downloadInvoice = (subscription: any) => {
    console.log("Downloading invoice for:", subscription)
    alert(t("Facture téléchargée!", "Invoice downloaded!"))
  }

  return (
    <PageShell>
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#007BFF] to-[#8E44AD] flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-card rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-accent transition-colors">
              <Camera className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold font-[var(--font-poppins)] mb-2 text-foreground">
                  {t("Profil", "Profile")}
                </h1>
                <p className="text-sm text-muted-foreground mb-4">
                  {t(
                    "Gérez vos informations et suivez vos progrès.",
                    "Manage your information and track your progress.",
                  )}
                </p>
              </div>
              <Link href="/settings">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 hover:bg-accent bg-card border-gray-200 dark:border-gray-700"
                >
                  <Settings className="w-4 h-4" />
                  {t("Paramètres", "Settings")}
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <Badge variant="outline" className="bg-[#007BFF]/10 text-[#007BFF] border-[#007BFF]/20">
                {t("Niveau", "Level")} {userStats.level}
              </Badge>
              <span className="text-muted-foreground">
                {userStats.testsCompleted} {t("tests complétés", "tests completed")}
              </span>
            </div>
          </div>
        </div>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-4 text-center hover:bg-accent/50 transition-colors">
            <BarChart3 className="w-6 h-6 text-[#007BFF] mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {userStats.averageScore === 0 ? "—" : `${userStats.averageScore}%`}
            </div>
            <div className="text-xs text-muted-foreground">{t("Score moyen", "Average score")}</div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-4 text-center hover:bg-accent/50 transition-colors">
            <Target className="w-6 h-6 text-[#2ECC71] mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {userStats.currentStreak === 0 ? "—" : userStats.currentStreak}
            </div>
            <div className="text-xs text-muted-foreground">{t("Jours consécutifs", "Day streak")}</div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-4 text-center hover:bg-accent/50 transition-colors">
            <Award className="w-6 h-6 text-[#F39C12] mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {userStats.achievements === 0 ? "—" : userStats.achievements}
            </div>
            <div className="text-xs text-muted-foreground">{t("Réussites", "Achievements")}</div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-4 text-center hover:bg-accent/50 transition-colors">
            <Settings className="w-6 h-6 text-[#8E44AD] mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {userStats.totalStudyTime === "0h 0m" ? "—" : userStats.totalStudyTime}
            </div>
            <div className="text-xs text-muted-foreground">{t("Temps d'étude", "Study time")}</div>
          </div>
        </section>

        <FreeTrialTeaser />

        <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Badge className="w-5 h-5 rounded-full bg-[#2ECC71]" />
            <h2 className="text-lg font-semibold font-[var(--font-poppins)] text-foreground">
              {t("Abonnement", "Subscription")}
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm mb-4">
            {trialActive ? (
              <>
                <Badge className="bg-[#2ECC71] text-black">1‑day free trial</Badge>
                <span className="text-muted-foreground">
                  {t("Temps restant", "Time remaining")}: {trialRemaining}
                </span>
                {user && (
                  <span className="text-muted-foreground ml-2">{t("Connecté en tant que", "Signed in as")} {user.name || user.username}</span>
                )}
              </>
            ) : (
              <Badge variant="outline">{t("Aucun abonnement actif", "No active subscription")}</Badge>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button className="bg-gradient-to-r from-[#007BFF] to-[#8E44AD] hover:from-[#007BFF]/90 hover:to-[#8E44AD]/90 text-white">
              {t("Gérer l'abonnement", "Manage subscription")}
            </Button>
            <Button variant="outline" className="bg-card border-gray-200 dark:border-gray-700" disabled={!trialActive}>
              {t("Annuler l'essai", "Cancel trial")}
            </Button>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold font-[var(--font-poppins)] text-foreground">
              {t("Historique des abonnements", "Subscription History")}
            </h2>
          </div>

          {subscriptionHistory.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>{t("Aucun historique d'abonnement", "No subscription history")}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {subscriptionHistory.map((subscription) => (
                <Card key={subscription.id} className="bg-muted/50 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">{subscription.plan.plan}</h3>
                          <Badge className={getStatusColor(subscription.status)}>{subscription.status}</Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">{t("Durée", "Duration")}</p>
                            <p className="font-medium">{subscription.plan.period}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">{t("Montant", "Amount")}</p>
                            <p className="font-medium">
                              {Math.round(subscription.plan.price * 1.1925).toLocaleString()} CFA
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">{t("Méthode", "Method")}</p>
                            <p className="font-medium">
                              {subscription.method === "card"
                                ? `${subscription.cardBrand?.toUpperCase()} •••• ${subscription.lastFour}`
                                : `${subscription.operator?.toUpperCase()} •••• ${subscription.phone}`}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">{t("Date", "Date")}</p>
                            <p className="font-medium">
                              {new Date(subscription.createdAt).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadInvoice(subscription)}
                          className="border-gray-200 dark:border-gray-700"
                        >
                          <Download className="h-4 w-4 mr-1" />
                          {t("Facture", "Invoice")}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold font-[var(--font-poppins)] text-foreground">
              {t("Informations personnelles", "Personal information")}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {t("Nom", "Name")}
              </Label>
              <Input id="name" placeholder={t("Votre nom", "Your name")} className="h-11 bg-background border-gray-200 dark:border-gray-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="h-11 bg-background border-gray-200 dark:border-gray-700"
              />
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <h3 className="text-base font-medium text-foreground">{t("Préférences", "Preferences")}</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:bg-accent/50 transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">
                    {t("Notifications par email", "Email notifications")}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {t("Recevez des mises à jour sur vos progrès", "Receive updates about your progress")}
                  </div>
                </div>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:bg-accent/50 transition-colors">
              <div className="flex items-center gap-3">
                <Target className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">
                    {t("Rappels d'objectif quotidien", "Daily goal reminders")}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {t("Restez motivé avec des rappels quotidiens", "Stay motivated with daily reminders")}
                  </div>
                </div>
              </div>
              <Switch />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
              {t("Sauvegarder les modifications", "Save changes")}
            </Button>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
