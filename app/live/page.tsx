"use client"

import { useState, useMemo } from "react"
import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Video, Lock, UserCheck, MessageCircle, Star, Crown, Shield, UserPlus } from "lucide-react"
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
    pro: ["free", "essential", "premium", "pro"],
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
        active ? "bg-primary text-primary-foreground border-primary" : "bg-secondary hover:bg-accent border-gray-200 dark:border-gray-700"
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
        <header className="mb-12 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 mb-6">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("En direct", "Live")}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              {t("Sessions Live Interactives", "Interactive Live Sessions")}
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              {t(
                "Rejoignez nos sessions en direct animées par des experts certifiés. Apprenez, pratiquez et progressez en temps réel.",
                "Join our live sessions led by certified experts. Learn, practice and progress in real time.",
              )}
            </p>
            
            {/* Statistiques simples */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">24/7</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">{t("Disponibilité", "Availability")}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">15+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">{t("Experts", "Experts")}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">500+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">{t("Sessions", "Sessions")}</div>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-10">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            {/* Simple live indicator */}
            <div className="bg-red-500 h-1"></div>
            
            <div className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      <Video className="h-8 w-8 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className="bg-red-500 text-white text-xs px-2 py-1">LIVE</Badge>
                      <Badge
                        variant="outline"
                        className="border-slate-300 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800"
                      >
                        {t("En cours", "Ongoing")}
                      </Badge>
                    </div>
                    
                    <h2 className="text-xl md:text-2xl font-bold mb-3 text-slate-900 dark:text-white">
                      {t("Atelier d'Expression Orale Avancée", "Advanced Oral Expression Workshop")}
                    </h2>
                    
                    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{t("23 participants actifs", "23 active participants")}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <UserCheck className="h-4 w-4" />
                        <span>
                          {t("Animé par Aïcha Dubois & Julien Martin", "Led by Aïcha Dubois & Julien Martin")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{t("Commencé il y a 15 min", "Started 15 min ago")}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="lg"
                    className="bg-red-500 hover:bg-red-600 text-white shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    <Video className="h-5 w-5 mr-2" />
                    {t("Rejoindre maintenant", "Join now")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-slate-300 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    {t("Programmer un rappel", "Set reminder")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sessions Privées 1-on-1 - Pro+ Only */}
        <section className="mb-10">
          <div className="relative overflow-hidden rounded-2xl border-2 border-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-500/20 bg-gradient-to-br from-purple-50/50 via-pink-50/50 to-orange-50/50 dark:from-purple-950/30 dark:via-pink-950/30 dark:to-orange-950/30 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-orange-500/5" />
            <div className="relative p-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 shadow-lg">
                        PRO+
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm">
                        {t("Sessions Privées", "Private Sessions")}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="border-purple-300 text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/20"
                      >
                        {t("1-on-1", "1-on-1")}
                      </Badge>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mb-2 text-foreground">
                      {t("Sessions Privées avec Encadreurs", "Private Sessions with Instructors")}
                    </h2>
                    <p className="text-muted-foreground mb-3 max-w-2xl">
                      {t(
                        "Réservez des sessions personnalisées 1-on-1 avec nos experts certifiés. Accès exclusif aux élèves Pro+ pour un apprentissage sur mesure.",
                        "Book personalized 1-on-1 sessions with our certified experts. Exclusive access for Pro+ students for tailored learning."
                      )}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <UserCheck className="h-4 w-4" />
                        <span>{t("15+ encadreurs disponibles", "15+ instructors available")}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        <span>{t("4.9/5 évaluation moyenne", "4.9/5 average rating")}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{t("Chat intégré", "Integrated chat")}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  {userTier === "pro" ? (
                    <>
                      <Button
                        size="lg"
                        onClick={() => window.location.href = "/avantages-pro"}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                      >
                        <UserPlus className="h-5 w-5 mr-2" />
                        {t("Voir les encadreurs", "View instructors")}
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors duration-200 bg-transparent"
                      >
                        <MessageCircle className="h-5 w-5 mr-2" />
                        {t("Mes sessions", "My sessions")}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        size="lg"
                        onClick={() => window.location.href = "/abonnement"}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                      >
                        <Crown className="h-5 w-5 mr-2" />
                        {t("Passer en Pro", "Upgrade to Pro")}
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() => window.location.href = "/avantages-pro"}
                        className="border-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors duration-200 bg-transparent"
                      >
                        <Shield className="h-5 w-5 mr-2" />
                        {t("Découvrir les avantages", "Discover benefits")}
                      </Button>
                    </>
                  )}
                </div>
              </div>
              
              {/* Liste des encadreurs disponibles (visible uniquement pour Pro) */}
              {userTier === "pro" && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4 text-foreground">
                    {t("Encadreurs Disponibles", "Available Instructors")}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { name: "Aïcha Dubois", role: "Manager", rating: 4.9, students: 127, subjects: ["Grammaire", "Expression Orale"], online: true },
                      { name: "Julien Martin", role: "Manager", rating: 4.8, students: 98, subjects: ["Vocabulaire", "Compréhension"], online: true },
                      { name: "Marie Laurent", role: "Admin", rating: 5.0, students: 156, subjects: ["TCF/TEF", "Exam Prep"], online: false },
                      { name: "Pierre Dubois", role: "Manager", rating: 4.7, students: 89, subjects: ["Expression Écrite", "Culture"], online: true },
                      { name: "Sophie Moreau", role: "Admin", rating: 4.9, students: 134, subjects: ["Phonétique", "Conversation"], online: true },
                      { name: "Thomas Bernard", role: "Manager", rating: 4.8, students: 112, subjects: ["Littérature", "Histoire"], online: false }
                    ].map((instructor, index) => (
                      <div
                        key={index}
                        className="group relative rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-4 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-lg">
                              {instructor.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${instructor.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-foreground truncate">{instructor.name}</h4>
                              <Badge variant="outline" className="text-xs border-purple-300 text-purple-700 dark:text-purple-300">
                                {instructor.role}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1 mb-2">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span className="text-sm text-muted-foreground">{instructor.rating}</span>
                              <span className="text-xs text-muted-foreground">({instructor.students} élèves)</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mb-3">
                              {instructor.subjects.slice(0, 2).map((subject, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs border-gray-200 dark:border-gray-700 text-muted-foreground">
                                  {subject}
                                </Badge>
                              ))}
                            </div>
                            <Button
                              size="sm"
                              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                            >
                              <MessageCircle className="h-4 w-4 mr-2" />
                              {t("Contacter", "Contact")}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Filter bar - pill groups */}
        <section className="w-full mb-8">
          <div className="w-full flex flex-wrap gap-3 bg-secondary rounded-xl p-3 border border-gray-200 dark:border-gray-700">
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
            <Button variant="outline" size="sm" className="border-gray-200 dark:border-gray-700 hover:bg-secondary bg-transparent">
              {t("Voir tout", "View all")}
            </Button>
          </div>
          <div className="space-y-4">
            {upcomingSessions.slice(0, 5).map((session, index) => (
              <div
                key={session.id}
                className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="text-center min-w-[100px] p-3 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/40 dark:to-purple-950/40 border border-gray-200 dark:border-gray-700">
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
                        {/* Supprimer la vérification isRecorded car elle n'existe pas */}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <UserCheck className="h-4 w-4" />
                          <span>{session.instructor || t("Instructeur", "Instructor")}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>
                            {session.participants}/{session.maxParticipants} {t("participants", "participants")}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{session.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end gap-2">
                      <Badge
                        className="text-white border-0 font-medium shadow-sm"
                        style={{ backgroundColor: (sessionTypeColors as any)["workshop"] }}
                      >
                        {session.tags?.[0]?.toUpperCase() || "B1"}
                      </Badge>
                      {session.subscriptionTier !== "free" ? (
                        <Badge variant="outline" className="text-xs border-gray-200 dark:border-gray-700">
                          {session.price ? `${session.price} CFA` : session.subscriptionTier}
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
    pro: ["free", "essential", "premium", "pro"],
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
            className="group rounded-2xl border border-gray-200 dark:border-gray-700 bg-card overflow-hidden hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300"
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
                  <Badge variant="outline" className="bg-card/95 text-foreground border-gray-200 dark:border-gray-700 shadow-lg">
                    {session.price ? `${session.price} CFA` : (session.requiredTier || session.subscriptionTier)}
                  </Badge>
                )}
              </div>
              <div className="absolute top-4 right-4">
                {session.isRecorded && (
                  <Badge variant="outline" className="bg-card/95 text-foreground border-gray-200 dark:border-gray-700 shadow-lg">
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

              <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-secondary border border-gray-200 dark:border-gray-700">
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
