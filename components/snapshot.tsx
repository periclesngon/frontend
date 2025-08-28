"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Calendar, 
  Clock, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Trophy,
  Star,
  ArrowRight,
  Zap,
  Target,
  MessageCircle,
  Video,
  Award,
  CheckCircle,
  Timer,
  Flame,
  BarChart3,
  Play
} from "lucide-react"
import { useLang } from "./language-provider"
import Link from "next/link"

const recentAchievements = [
  {
    id: "vocabulary-master",
    title: { fr: "Maître du vocabulaire", en: "Vocabulary Master" },
    description: { fr: "100 mots appris cette semaine", en: "100 words learned this week" },
    icon: BookOpen,
    color: "#2ECC71",
    date: "2024-01-15",
    xp: 50
  },
  {
    id: "streak-warrior",
    title: { fr: "Guerrier des séries", en: "Streak Warrior" },
    description: { fr: "7 jours consécutifs d'apprentissage", en: "7 consecutive days of learning" },
    icon: Flame,
    color: "#F39C12",
    date: "2024-01-14",
    xp: 75
  },
  {
    id: "grammar-expert",
    title: { fr: "Expert en grammaire", en: "Grammar Expert" },
    description: { fr: "Réussite parfaite au test B2", en: "Perfect score on B2 test" },
    icon: Award,
    color: "#8E44AD",
    date: "2024-01-13",
    xp: 100
  }
]

const upcomingEvents = [
  {
    id: "live-session",
    title: { fr: "Session live: Expression orale", en: "Live Session: Oral Expression" },
    time: "18:00",
    date: { fr: "Aujourd'hui", en: "Today" },
    participants: 15,
    maxParticipants: 20,
    type: "live",
    color: "#E74C3C",
    level: "B2"
  },
  {
    id: "weekly-challenge",
    title: { fr: "Défi hebdomadaire: Grammaire", en: "Weekly Challenge: Grammar" },
    time: "09:00",
    date: { fr: "Demain", en: "Tomorrow" },
    participants: 245,
    maxParticipants: 500,
    type: "challenge",
    color: "#007BFF",
    level: "A2-C1"
  }
]

const weeklyStats = {
  studyTime: 180, // minutes
  testsCompleted: 12,
  averageScore: 85,
  streak: 7,
  xpEarned: 320
}

export default function Snapshot() {
  const { t, lang } = useLang()
  const loggedIn = true

  if (!loggedIn) {
    return (
      <section aria-labelledby="snapshot-title" className="py-6">
        <h2 id="snapshot-title" className="sr-only">
          Snapshot
        </h2>
        <div className="rounded-xl border bg-card p-6 flex items-center justify-between hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                {lang === "fr" ? "Prêt à commencer ?" : "Ready to start?"}
              </h3>
              <p className="text-sm text-muted-foreground">
            {lang === "fr"
              ? "Commencez un exercice rapide pour lancer votre progression."
              : "Start a quick drill to kick off your progress."}
              </p>
            </div>
          </div>
          <Link href="/test-niveau">
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Play className="h-4 w-4" />
              {lang === "fr" ? "Démarrer" : "Quick start"}
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="snapshot-heading" className="py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 id="snapshot-heading" className="text-2xl md:text-3xl font-bold font-[var(--font-poppins)] mb-2">
            {lang === "fr" ? "Votre activité" : "Your Activity"}
      </h2>
          <p className="text-muted-foreground">
            {lang === "fr" ? "Suivez vos progrès et découvrez vos dernières réussites" : "Track your progress and discover your latest achievements"}
          </p>
        </div>
        <Link href="/achievements">
          <Button variant="outline" size="sm" className="gap-2 hover:scale-105 transition-transform">
            <Trophy className="h-4 w-4" />
            {lang === "fr" ? "Voir tout" : "View all"}
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Weekly Stats Overview */}
        <div className="lg:col-span-3 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border-blue-200/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <Timer className="h-6 w-6 text-[#007BFF]" />
                </div>
                <div className="text-2xl font-bold text-[#007BFF]">{Math.floor(weeklyStats.studyTime / 60)}h {weeklyStats.studyTime % 60}m</div>
                <div className="text-xs text-muted-foreground">{lang === "fr" ? "Temps d'étude" : "Study time"}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-6 w-6 text-[#2ECC71]" />
                </div>
                <div className="text-2xl font-bold text-[#2ECC71]">{weeklyStats.testsCompleted}</div>
                <div className="text-xs text-muted-foreground">{lang === "fr" ? "Tests complétés" : "Tests completed"}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/20 dark:to-violet-950/20 border-purple-200/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <BarChart3 className="h-6 w-6 text-[#8E44AD]" />
                </div>
                <div className="text-2xl font-bold text-[#8E44AD]">{weeklyStats.averageScore}%</div>
                <div className="text-xs text-muted-foreground">{lang === "fr" ? "Score moyen" : "Average score"}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-950/20 dark:to-yellow-950/20 border-orange-200/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <Flame className="h-6 w-6 text-[#F39C12]" />
              </div>
                <div className="text-2xl font-bold text-[#F39C12]">{weeklyStats.streak}</div>
                <div className="text-xs text-muted-foreground">{lang === "fr" ? "Jours de suite" : "Day streak"}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 border-pink-200/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-6 w-6 text-[#E74C3C]" />
            </div>
                <div className="text-2xl font-bold text-[#E74C3C]">{weeklyStats.xpEarned}</div>
                <div className="text-xs text-muted-foreground">{lang === "fr" ? "XP gagnés" : "XP earned"}</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Achievements */}
        <Card className="lg:col-span-2 hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#2ECC71] via-[#F39C12] to-[#8E44AD]" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center gap-3">
                <div className="p-2 bg-[#F39C12]/10 rounded-lg">
                  <Trophy className="h-5 w-5 text-[#F39C12]" />
              </div>
                {lang === "fr" ? "Réussites récentes" : "Recent Achievements"}
              </h3>
              <Badge variant="secondary" className="bg-[#F39C12]/10 text-[#F39C12] border-[#F39C12]/20">
                {recentAchievements.length} {lang === "fr" ? "nouvelles" : "new"}
              </Badge>
            </div>
            
            <div className="space-y-4">
              {recentAchievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <div 
                    key={achievement.id} 
                    className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-muted/30 to-muted/10 hover:from-muted/50 hover:to-muted/30 transition-all duration-300 hover:scale-[1.02] border border-border/50"
                  >
                    <div 
                      className="p-3 rounded-xl shadow-sm"
                      style={{ backgroundColor: `${achievement.color}20` }}
                    >
                      <Icon className="h-6 w-6" style={{ color: achievement.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">
                        {lang === "fr" ? achievement.title.fr : achievement.title.en}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {lang === "fr" ? achievement.description.fr : achievement.description.en}
                      </p>
                      <div className="text-xs text-muted-foreground mt-1">
                        {new Date(achievement.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-[#F39C12]/10 rounded-full">
                      <Star className="h-4 w-4 text-[#F39C12] fill-current" />
                      <span className="text-sm font-semibold text-[#F39C12]">+{achievement.xp} XP</span>
            </div>
          </div>
                )
              })}
              
              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4 text-[#2ECC71]" />
                    {lang === "fr" ? "Progression cette semaine" : "Weekly progress"}
                  </div>
                  <div className="text-sm font-medium text-[#2ECC71]">+125% XP</div>
              </div>
                <Progress value={75} className="mt-2 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#007BFF] to-[#E74C3C]" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <div className="p-2 bg-[#007BFF]/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-[#007BFF]" />
                </div>
                {lang === "fr" ? "À venir" : "Upcoming"}
              </h3>
            </div>
            
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div 
                  key={event.id} 
                  className="p-4 rounded-xl border border-border/50 hover:shadow-md transition-all duration-300 hover:border-border"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {event.type === "live" ? (
                        <Video className="h-4 w-4 text-[#E74C3C]" />
                      ) : (
                        <Target className="h-4 w-4 text-[#007BFF]" />
                      )}
                      <Badge 
                        variant="outline" 
                        className="text-xs"
                        style={{ 
                          borderColor: event.color + "40",
                          color: event.color 
                        }}
                      >
                        {event.level}
                      </Badge>
                    </div>
                    {event.type === "live" && (
                      <Badge className="bg-[#E74C3C] text-white text-xs animate-pulse">
                        LIVE
                      </Badge>
                    )}
                  </div>
                  
                  <h4 className="font-medium text-sm mb-2 leading-tight">
                    {lang === "fr" ? event.title.fr : event.title.en}
                  </h4>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {lang === "fr" ? event.date.fr : event.date.en}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {event.participants}/{event.maxParticipants}
                    </div>
                    <Progress 
                      value={(event.participants / event.maxParticipants) * 100} 
                      className="w-16 h-1.5" 
                    />
                  </div>
                </div>
              ))}
              
              <Link href="/live">
                <Button variant="outline" className="w-full gap-2 mt-4">
                  <ArrowRight className="h-4 w-4" />
                  {lang === "fr" ? "Voir tous les événements" : "View all events"}
                </Button>
            </Link>
          </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">
          {lang === "fr" ? "Actions rapides" : "Quick Actions"}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/test-niveau">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="p-3 bg-[#2ECC71]/10 rounded-full inline-flex mb-3 group-hover:scale-110 transition-transform">
                  <Target className="h-6 w-6 text-[#2ECC71]" />
                </div>
                <h4 className="font-medium text-sm">
                  {lang === "fr" ? "Test de niveau" : "Level test"}
                </h4>
              </CardContent>
            </Card>
          </Link>

          <Link href="/tests">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="p-3 bg-[#007BFF]/10 rounded-full inline-flex mb-3 group-hover:scale-110 transition-transform">
                  <BookOpen className="h-6 w-6 text-[#007BFF]" />
                </div>
                <h4 className="font-medium text-sm">
                  {lang === "fr" ? "Exercices" : "Practice"}
                </h4>
              </CardContent>
            </Card>
          </Link>

          <Link href="/live">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="p-3 bg-[#E74C3C]/10 rounded-full inline-flex mb-3 group-hover:scale-110 transition-transform">
                  <Video className="h-6 w-6 text-[#E74C3C]" />
                </div>
                <h4 className="font-medium text-sm">
                  {lang === "fr" ? "Sessions live" : "Live sessions"}
                </h4>
              </CardContent>
            </Card>
          </Link>

          <Link href="/achievements">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="p-3 bg-[#F39C12]/10 rounded-full inline-flex mb-3 group-hover:scale-110 transition-transform">
                  <Trophy className="h-6 w-6 text-[#F39C12]" />
                </div>
                <h4 className="font-medium text-sm">
                  {lang === "fr" ? "Réussites" : "Achievements"}
                </h4>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  )
}