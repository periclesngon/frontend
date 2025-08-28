"use client"

import { useState, useMemo } from "react"
import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Video, Lock, UserCheck } from "lucide-react"
import { useLang } from "@/components/language-provider"
import { liveSessionData, getSessionsByTier, type SubscriptionTier } from "@/components/live-session-data"
import Image from "next/image"

const sessionTypeColors = {
  workshop: "#2ECC71",
  masterclass: "#8E44AD",
  practice: "#007BFF",
  "exam-prep": "#F39C12",
  conversation: "#E74C3C",
}

export default function LivePage() {
  const { lang } = useLang()
  const [userTier] = useState<SubscriptionTier>("free") // Mock user subscription
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const availableSessions = getSessionsByTier(userTier)
  const upcomingSessions = liveSessionData.filter((s) => s.status === "upcoming")

  const tierHierarchy: Record<SubscriptionTier, SubscriptionTier[]> = {
    free: ["free"],
    essential: ["free", "essential"],
    premium: ["free", "essential", "premium"],
    "pro+": ["free", "essential", "premium", "pro+"],
  }

  const canAccess = (sessionRequiredTier: SubscriptionTier) => {
    return tierHierarchy[userTier].includes(sessionRequiredTier)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return t("Aujourd'hui", "Today")
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return t("Demain", "Tomorrow")
    } else {
      return date.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      })
    }
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  // New combined filters
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedLevel, setSelectedLevel] = useState<string>("all")
  const categories = [
    "grammaire",
    "vocabulaire",
    "expression ecrite",
    "expression orale",
    "comprehension orale",
    "comprehension ecrite",
    "tcf/tef",
  ]
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"]

  const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")

  const filteredSessions = useMemo(() => {
    const categoryMatchers: Record<string, string[]> = {
      "grammaire": ["grammaire", "grammar"],
      "vocabulaire": ["vocabulaire", "vocabulary", "lexique"],
      "expression ecrite": ["ecriture", "écriture", "expression", "writing"],
      "expression orale": ["oral", "prononciation", "conversation", "speaking"],
      "comprehension orale": ["ecoute", "écoute", "listening", "audio", "orale"],
      "comprehension ecrite": ["lecture", "reading", "ecrite", "écrite"],
      "tcf/tef": ["tcf", "tef", "examen", "simulation"],
    }

    return upcomingSessions.filter((s: any) => {
      const level = s.level
      const tags: string[] = s.tags || []
      const titleNorm = normalize(s.title || "")

      const matchCategory =
        selectedCategory === "all" ||
        (categoryMatchers[selectedCategory] || [selectedCategory]).some((kw) =>
          titleNorm.includes(normalize(kw)) || tags.some((t: string) => normalize(t).includes(normalize(kw)))
        )

      const matchLevel = selectedLevel === "all" || level === selectedLevel

      return matchCategory && matchLevel
    })
  }, [upcomingSessions, selectedCategory, selectedLevel])

  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button
      className={`rounded-full text-xs px-3 py-1.5 font-medium border transition-colors ${
        active ? "bg-primary text-primary-foreground border-primary" : "bg-secondary hover:bg-accent border-border"
      }`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )

  return (
    <PageShell>
      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10">
        <header className="mb-12 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-green-500/10 rounded-2xl -z-10" />
          <div className="py-8 px-6">
            <h1 className="text-3xl md:text-4xl font-bold font-[var(--font-poppins)] mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
              {t("Sessions Live Interactives", "Interactive Live Sessions")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Rejoignez nos sessions en direct animées par des experts certifiés. Apprenez, pratiquez et progressez en temps réel.",
                "Join our live sessions led by certified experts. Learn, practice and progress in real time.",
              )}
            </p>
          </div>
        </header>

        <section className="mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500" />
            <div className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                      <Video className="h-8 w-8 text-white" />
                    </div>
                    <span className="absolute -top-1 -right-1 inline-flex h-4 w-4">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex h-4 w-4 rounded-full bg-red-500" />
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-red-500 text-white shadow-sm">LIVE</Badge>
                      <Badge
                        variant="outline"
                        className="border-orange-300 text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/20"
                      >
                        {t("En cours", "Ongoing")}
                      </Badge>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mb-2 text-foreground">
                      {t("Atelier d'Expression Orale Avancée", "Advanced Oral Expression Workshop")}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{t("23 participants actifs", "23 active participants")}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <UserCheck className="h-4 w-4" />
                        <span>
                          {t("Animé par Aïcha Dubois & Julien Martin", "Led by Aïcha Dubois & Julien Martin")}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{t("Commencé il y a 15 min", "Started 15 min ago")}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Video className="h-5 w-5 mr-2" />
                    {t("Rejoindre maintenant", "Join now")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-border hover:bg-secondary transition-colors duration-200 bg-transparent"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    {t("Programmer un rappel", "Set reminder")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter bar - pill groups */}
        <section className="w-full mb-8">
          <div className="w-full flex flex-wrap gap-3 bg-secondary rounded-xl p-3 border border-border">
            <div className="flex items-center gap-2">
              <Chip active={selectedCategory === "all"} onClick={() => setSelectedCategory("all")}>
                {t("Toutes", "All")}
              </Chip>
              {categories.map((c) => (
                <Chip key={c} active={selectedCategory === c} onClick={() => setSelectedCategory(c)}>
                  {c}
                </Chip>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {levels.map((l) => (
                <Chip key={l} active={selectedLevel === l} onClick={() => setSelectedLevel(l)}>
                  {l}
                </Chip>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <SessionGrid sessions={filteredSessions as any[]} userTier={userTier} />

        <section className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold font-[var(--font-poppins)] text-foreground">
              {t("Programme de la semaine", "This week's schedule")}
            </h2>
            <Button variant="outline" size="sm" className="border-border hover:bg-secondary bg-transparent">
              {t("Voir tout", "View all")}
            </Button>
          </div>
          <div className="space-y-4">
            {upcomingSessions.slice(0, 5).map((session, index) => (
              <div
                key={session.id}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="text-center min-w-[100px] p-3 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-border">
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {formatDate(session.date)}
                      </div>
                      <div className="text-sm font-medium text-purple-600 dark:text-purple-400">
                        {formatTime(session.date)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg text-foreground">
                          {lang === "fr" ? session.title : session.titleEn}
                        </h3>
                        {session.isRecorded && (
                          <Badge variant="outline" className="text-xs border-border">
                            <Video className="h-3 w-3 mr-1" />
                            {t("Enregistré", "Recorded")}
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <UserCheck className="h-4 w-4" />
                          <span>{session.managers?.join(", ") || t("Instructeur", "Instructor")}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>
                            {session.currentParticipants}/{session.maxParticipants} {t("participants", "participants")}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{session.duration} min</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end gap-2">
                      <Badge
                        className="text-white border-0 font-medium shadow-sm"
                        style={{ backgroundColor: (sessionTypeColors as any)[session.type] }}
                      >
                        {session.level}
                      </Badge>
                      {session.requiredTier !== "free" ? (
                        <Badge variant="outline" className="text-xs border-border">
                          {session.price ? `${session.price} CFA` : session.requiredTier}
                        </Badge>
                      ) : (
                        <Badge className="bg-green-500 text-white text-xs shadow-sm">{t("Gratuit", "Free")}</Badge>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary hover:bg-primary/90"
                    >
                      {t("Rejoindre", "Join")}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  )
}

function SessionGrid({ sessions, userTier }: { sessions: any[]; userTier: SubscriptionTier }) {
  const { lang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const tierHierarchy: Record<SubscriptionTier, SubscriptionTier[]> = {
    free: ["free"],
    essential: ["free", "essential"],
    premium: ["free", "essential", "premium"],
    "pro+": ["free", "essential", "premium", "pro+"],
  }

  const canAccess = (sessionRequiredTier: SubscriptionTier) => {
    return tierHierarchy[userTier].includes(sessionRequiredTier)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return t("Aujourd'hui", "Today")
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return t("Demain", "Tomorrow")
    } else {
      return date.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      })
    }
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {sessions.map((session) => {
        const hasAccess = canAccess((session.requiredTier || session.subscriptionTier) as SubscriptionTier)
        const sessionTypeColor = (sessionTypeColors as any)[session.type]
        const spotsLeft = (session.maxParticipants || session.maxParticipants === 0 ? session.maxParticipants : session.max) - (session.currentParticipants || session.participants || 0)

        return (
          <div
            key={session.id}
            className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300"
          >
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={
                  session.image ||
                  `https://images.unsplash.com/photo-${
                    session.type === "workshop"
                      ? "1522202176988-b7cfb13b0c8e"
                      : session.type === "masterclass"
                        ? "1507003211169-0a1dd7228f2d"
                        : session.type === "exam-prep"
                          ? "1434030216411-0b793f4b4173"
                          : session.type === "conversation"
                            ? "1573496359142-b8d87734a5a2"
                            : "1522202176988-b7cfb13b0c8e"
                  }?w=400&h=225&fit=crop&auto=format`
                }
                alt={lang === "fr" ? session.title : session.titleEn}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {!hasAccess && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2 text-foreground text-center">
                    <Lock className="h-8 w-8" />
                    <span className="font-medium">
                      {(session.requiredTier || session.subscriptionTier) === "essential"
                        ? "Essential"
                        : (session.requiredTier || session.subscriptionTier) === "premium"
                          ? "Premium"
                          : "Pro+"}
                    </span>
                  </div>
                </div>
              )}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <Badge
                  className="text-white border-0 font-medium shadow-lg"
                  style={{ backgroundColor: sessionTypeColor }}
                >
                  {session.level}
                </Badge>
                {(session.requiredTier || session.subscriptionTier) === "free" ? (
                  <Badge className="bg-green-500 text-white shadow-lg">{t("Gratuit", "Free")}</Badge>
                ) : (
                  <Badge variant="outline" className="bg-card/95 text-foreground border-border shadow-lg">
                    {session.price ? `${session.price} CFA` : (session.requiredTier || session.subscriptionTier)}
                  </Badge>
                )}
              </div>
              <div className="absolute top-4 right-4">
                {session.isRecorded && (
                  <Badge variant="outline" className="bg-card/95 text-foreground border-border shadow-lg">
                    <Video className="h-3 w-3 mr-1" />
                    {t("Enregistré", "Recorded")}
                  </Badge>
                )}
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-between text-white text-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(session.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {formatTime(session.date)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {(session.currentParticipants || session.participants || 0)}/{session.maxParticipants || session.max}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-xl mb-3 line-clamp-2 text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {lang === "fr" ? session.title : session.titleEn}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                {lang === "fr" ? session.description : session.descriptionEn}
              </p>

              <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-secondary border border-border">
                <UserCheck className="h-5 w-5 text-blue-500" />
                <div className="text-sm font-medium text-secondary-foreground">
                  {t("Animé par", "Led by")} {" "}
                  <span className="text-blue-600 dark:text-blue-400">
                    {session.managers?.join(", ") || t("Instructeur", "Instructor")}
                  </span>
                </div>
              </div>

              {spotsLeft <= 5 && spotsLeft > 0 && (
                <div className="mb-4 p-2 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 text-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span className="font-medium">
                    {t(`Plus que ${spotsLeft} places`, `Only ${spotsLeft} spots left`)}
                  </span>
                </div>
              )}

              {spotsLeft === 0 && (
                <div className="mb-4 p-2 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="font-medium">{t("Session complète", "Session full")}</span>
                </div>
              )}

              <Button
                className="w-full gap-2 h-12 font-medium"
                disabled={!hasAccess || spotsLeft === 0}
                variant={hasAccess ? "default" : "outline"}
              >
                {!hasAccess ? (
                  <>
                    <Lock className="h-5 w-5" />
                    {t("Passer en", "Upgrade to")} {" "}
                    {(session.requiredTier || session.subscriptionTier) === "essential"
                      ? "Essential"
                      : (session.requiredTier || session.subscriptionTier) === "premium"
                        ? "Premium"
                        : "Pro+"}
                  </>
                ) : spotsLeft === 0 ? (
                  t("Complet", "Full")
                ) : (
                  <>
                    <UserCheck className="h-5 w-5" />
                    {t("Rejoindre la session", "Join session")}
                  </>
                )}
              </Button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
