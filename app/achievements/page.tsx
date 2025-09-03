"use client"

import { useState } from "react"
import PageShell from "@/components/page-shell"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Trophy,
  Medal,
  Star,
  Target,
  Flame,
  Calendar,
  TrendingUp,
  BookOpen,
  Users,
  CheckCircle,
  Lock,
  Zap,
  Crown,
  Gem,
  BarChart3,
  Award,
  Brain,
  Clock,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  Lightbulb,
  ChevronRight,
} from "lucide-react"
import { useLang } from "@/components/language-provider"

// Mock data for new system
const mockProgressData = [
  { month: "Jan", score: 65 },
  { month: "Fév", score: 72 },
  { month: "Mar", score: 78 },
  { month: "Avr", score: 85 },
  { month: "Mai", score: 82 },
  { month: "Jun", score: 88 },
]

const mockStrengths = [
  { area: "Grammaire", score: 92, trend: "up" },
  { area: "Vocabulaire", score: 88, trend: "up" },
  { area: "Compréhension écrite", score: 85, trend: "stable" },
]

const mockWeaknesses = [
  { area: "Expression orale", score: 68, trend: "down" },
  { area: "Compréhension orale", score: 72, trend: "up" },
  { area: "Expression écrite", score: 75, trend: "stable" },
]

const mockSuccessfulTests = [
  { id: 1, name: "TCF Grammaire A2", score: 85, date: "2024-03-20", maxScore: 100, cefrLevel: "A2", skillArea: "Grammaire" },
  { id: 2, name: "TEF Vocabulaire B1", score: 92, date: "2024-03-18", maxScore: 100, cefrLevel: "B1", skillArea: "Vocabulaire" },
  { id: 3, name: "TCF Compréhension B1", score: 88, date: "2024-03-15", maxScore: 100, cefrLevel: "B1", skillArea: "Compréhension" },
  { id: 4, name: "TEF Expression A2", score: 82, date: "2024-03-12", maxScore: 100, cefrLevel: "A2", skillArea: "Expression" },
  { id: 5, name: "Test de Niveau B1", score: 89, date: "2024-03-10", maxScore: 100, cefrLevel: "B1", skillArea: "Global" },
]

const mockPointsHistory = [
  { date: "2024-03-20", points: 15, activity: "Test TCF Grammaire" },
  { date: "2024-03-18", points: 25, activity: "Test TEF Vocabulaire" },
  { date: "2024-03-15", points: 20, activity: "Test TCF Compréhension" },
  { date: "2024-03-12", points: 18, activity: "Test TEF Expression" },
  { date: "2024-03-10", points: 12, activity: "Cours complété" },
]

const mockPerformanceMetrics = {
  averageScore: 82,
  improvementTrend: 15, // percentage improvement
  timeSpent: 45, // hours this month
  platformAverage: 75,
  testsCompleted: 12,
  successRate: 83, // percentage
}

const mockLearningAnalytics = {
  totalTimeSpent: 156, // hours
  currentStreak: 7, // days
  longestStreak: 14, // days
  weeklyAverage: 8, // hours
  subjectDistribution: [
    { subject: "Grammaire", hours: 45, percentage: 29 },
    { subject: "Vocabulaire", hours: 38, percentage: 24 },
    { subject: "Compréhension", hours: 35, percentage: 22 },
    { subject: "Expression", hours: 38, percentage: 25 },
  ]
}

const mockAIRecommendations = [
  {
    id: 1,
    type: "skill_improvement",
    title: "Améliorer l'expression orale (A2→B1)",
    description: "Votre expression orale est à A2.3. Concentrez-vous sur les structures B1 pour progresser",
    confidence: 94,
    action: "Commencer parcours B1 oral",
    priority: "high",
    cefrTarget: "B1",
    currentLevel: "A2.3"
  },
  {
    id: 2,
    type: "level_preparation",
    title: "Préparer le passage en B2",
    description: "Avec 285 points, vous approchez du niveau B2. Renforcez l'expression écrite",
    confidence: 87,
    action: "Test de préparation B2",
    priority: "high",
    cefrTarget: "B2",
    currentLevel: "B1.2"
  },
  {
    id: 3,
    type: "study_time",
    title: "Optimiser vos sessions d'étude",
    description: "Vos meilleures performances sont entre 9h et 11h pour les niveaux B1+",
    confidence: 78,
    action: "Planifier des sessions",
    priority: "medium",
    cefrTarget: "B1",
    currentLevel: "B1.2"
  },
  {
    id: 4,
    type: "test_recommendation",
    title: "Test de niveau recommandé",
    description: "Il y a 3 semaines depuis votre dernier test. Vérifiez vos progrès B1→B2",
    confidence: 82,
    action: "Passer le test",
    priority: "medium",
    cefrTarget: "B2",
    currentLevel: "B1.2"
  },
]

// CEFR Level System
const cefrLevels = [
  { code: "A1", name: { fr: "Débutant", en: "Beginner" }, pointsRequired: 0, color: "#2ECC71" },
  { code: "A2", name: { fr: "Élémentaire", en: "Elementary" }, pointsRequired: 100, color: "#3498DB" },
  { code: "B1", name: { fr: "Intermédiaire", en: "Intermediate" }, pointsRequired: 250, color: "#F39C12" },
  { code: "B2", name: { fr: "Intermédiaire Avancé", en: "Upper Intermediate" }, pointsRequired: 450, color: "#E67E22" },
  { code: "C1", name: { fr: "Avancé", en: "Advanced" }, pointsRequired: 700, color: "#9B59B6" },
  { code: "C2", name: { fr: "Maîtrise", en: "Mastery" }, pointsRequired: 1000, color: "#E74C3C" },
]

const getCurrentCEFRLevel = (points: number) => {
  for (let i = cefrLevels.length - 1; i >= 0; i--) {
    if (points >= cefrLevels[i].pointsRequired) {
      return {
        current: cefrLevels[i],
        next: cefrLevels[i + 1] || null,
        subLevel: Math.min(3, Math.floor((points - cefrLevels[i].pointsRequired) /
          ((cefrLevels[i + 1]?.pointsRequired || points + 100) - cefrLevels[i].pointsRequired) * 3) + 1)
      }
    }
  }
  return { current: cefrLevels[0], next: cefrLevels[1], subLevel: 1 }
}

// Mock achievements data
const mockAchievements = [
  {
    id: "first-test",
    title: "Premier Test",
    titleEn: "First Test",
    description: "Complétez votre premier test",
    descriptionEn: "Complete your first test",
    icon: Target,
    color: "#2ECC71",
    category: "beginner",
    points: 10,
    unlocked: true,
    unlockedAt: "2024-03-15T10:30:00Z",
    rarity: "common",
  },
  {
    id: "perfect-score",
    title: "Score Parfait",
    titleEn: "Perfect Score",
    description: "Obtenez 100% à un test",
    descriptionEn: "Get 100% on a test",
    icon: Star,
    color: "#F39C12",
    category: "performance",
    points: 50,
    unlocked: true,
    unlockedAt: "2024-03-18T14:20:00Z",
    rarity: "rare",
  },
  {
    id: "streak-7",
    title: "Série de 7 jours",
    titleEn: "7-Day Streak",
    description: "Étudiez 7 jours consécutifs",
    descriptionEn: "Study for 7 consecutive days",
    icon: Flame,
    color: "#E74C3C",
    category: "consistency",
    points: 25,
    unlocked: true,
    unlockedAt: "2024-03-20T09:15:00Z",
    rarity: "uncommon",
  },
  {
    id: "tcf-master",
    title: "Maître TCF",
    titleEn: "TCF Master",
    description: "Réussissez 10 tests TCF",
    descriptionEn: "Pass 10 TCF tests",
    icon: Crown,
    color: "#8E44AD",
    category: "mastery",
    points: 100,
    unlocked: false,
    progress: 7,
    maxProgress: 10,
    rarity: "legendary",
  },
  {
    id: "speed-demon",
    title: "Démon de Vitesse",
    titleEn: "Speed Demon",
    description: "Complétez un test en moins de 5 minutes",
    descriptionEn: "Complete a test in under 5 minutes",
    icon: Zap,
    color: "#007BFF",
    category: "performance",
    points: 30,
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    rarity: "rare",
  },
  {
    id: "social-learner",
    title: "Apprenant Social",
    titleEn: "Social Learner",
    description: "Participez à 5 sessions live",
    descriptionEn: "Participate in 5 live sessions",
    icon: Users,
    color: "#2ECC71",
    category: "social",
    points: 40,
    unlocked: false,
    progress: 2,
    maxProgress: 5,
    rarity: "uncommon",
  },
  {
    id: "knowledge-seeker",
    title: "Chercheur de Savoir",
    titleEn: "Knowledge Seeker",
    description: "Complétez 50 cours",
    descriptionEn: "Complete 50 courses",
    icon: BookOpen,
    color: "#F39C12",
    category: "learning",
    points: 75,
    unlocked: false,
    progress: 23,
    maxProgress: 50,
    rarity: "epic",
  },
  {
    id: "diamond-level",
    title: "Niveau Diamant",
    titleEn: "Diamond Level",
    description: "Atteignez le niveau C2",
    descriptionEn: "Reach C2 level",
    icon: Gem,
    color: "#00D4FF",
    category: "mastery",
    points: 200,
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    rarity: "legendary",
  },
]

// CEFR Level System
const cefrLevels = [
  { code: "A1", name: { fr: "Débutant", en: "Beginner" }, pointsRequired: 0, color: "#2ECC71" },
  { code: "A2", name: { fr: "Élémentaire", en: "Elementary" }, pointsRequired: 100, color: "#3498DB" },
  { code: "B1", name: { fr: "Intermédiaire", en: "Intermediate" }, pointsRequired: 250, color: "#F39C12" },
  { code: "B2", name: { fr: "Intermédiaire Avancé", en: "Upper Intermediate" }, pointsRequired: 450, color: "#E67E22" },
  { code: "C1", name: { fr: "Avancé", en: "Advanced" }, pointsRequired: 700, color: "#9B59B6" },
  { code: "C2", name: { fr: "Maîtrise", en: "Mastery" }, pointsRequired: 1000, color: "#E74C3C" },
]

const getCurrentCEFRLevel = (points: number) => {
  for (let i = cefrLevels.length - 1; i >= 0; i--) {
    if (points >= cefrLevels[i].pointsRequired) {
      return {
        current: cefrLevels[i],
        next: cefrLevels[i + 1] || null,
        subLevel: Math.min(3, Math.floor((points - cefrLevels[i].pointsRequired) /
          ((cefrLevels[i + 1]?.pointsRequired || points + 100) - cefrLevels[i].pointsRequired) * 3) + 1)
      }
    }
  }
  return { current: cefrLevels[0], next: cefrLevels[1], subLevel: 1 }
}

const mockStats = {
  totalPoints: 285, // B1 level with some progress
  successfulTests: 3,
  totalTests: 8,
  completionPercentage: 38,
  weeklyPoints: 15,
  // CEFR-specific stats
  currentCEFRLevel: "B1",
  cefrSubLevel: 2, // B1.2
  skillLevels: {
    grammar: { level: "B1", subLevel: 3, progress: 85 },
    vocabulary: { level: "B1", subLevel: 2, progress: 60 },
    listening: { level: "B1", subLevel: 3, progress: 90 },
    reading: { level: "B1", subLevel: 2, progress: 70 },
    speaking: { level: "A2", subLevel: 3, progress: 95 },
    writing: { level: "B1", subLevel: 1, progress: 40 },
  }
}

const rarityColors = {
  common: "#6B7280",
  uncommon: "#2ECC71",
  rare: "#007BFF",
  epic: "#8E44AD",
  legendary: "#F39C12",
}

const categoryIcons = {
  beginner: Target,
  performance: Star,
  consistency: Flame,
  mastery: Crown,
  social: Users,
  learning: BookOpen,
}

export default function AchievementsPage() {
  const { lang } = useLang()
  const [activeTab, setActiveTab] = useState<string>("progres")
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)



  return (
    <PageShell>
      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="h-8 w-8 text-[#F39C12]" />
            <h1 className="text-2xl md:text-3xl font-semibold font-[var(--font-poppins)] text-foreground">
              {t("Réussites", "Achievements")}
            </h1>
          </div>
          <p className="text-muted-foreground">
            {t(
              "Suivez vos progrès et débloquez des récompenses en apprenant le français",
              "Track your progress and unlock rewards while learning French",
            )}
          </p>
        </header>

        {/* CEFR-Based Stats Overview */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#F39C12]/5 to-[#F39C12]/10 rounded-xl p-6 border border-[#F39C12]/20">
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="h-6 w-6 text-[#F39C12]" />
                <span className="text-sm font-medium text-[#F39C12]">{t("Points totaux", "Total Points")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{mockStats.totalPoints}</div>
              <div className="text-xs text-muted-foreground">
                {(() => {
                  const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                  const nextLevelPoints = levelInfo.next?.pointsRequired || mockStats.totalPoints + 100
                  return `${nextLevelPoints - mockStats.totalPoints} ${t("pour", "to")} ${levelInfo.next?.code || "C2+"}`
                })()}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#2ECC71]/5 to-[#2ECC71]/10 rounded-xl p-6 border border-[#2ECC71]/20">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="h-6 w-6 text-[#2ECC71]" />
                <span className="text-sm font-medium text-[#2ECC71]">{t("Réussites", "Success")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {mockStats.successfulTests}/{mockStats.totalTests}
              </div>
              <div className="text-xs text-muted-foreground">
                {mockStats.completionPercentage}% {t("complété", "completed")}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#F39C12]/5 to-[#F39C12]/10 rounded-xl p-6 border border-[#F39C12]/20">
              <div className="flex items-center gap-3 mb-2">
                <BookOpen className="h-6 w-6 text-[#F39C12]" />
                <span className="text-sm font-medium text-[#F39C12]">{t("Niveau CECRL", "CEFR Level")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {mockStats.currentCEFRLevel}.{mockStats.cefrSubLevel}
              </div>
              <div className="text-xs text-muted-foreground">
                {(() => {
                  const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                  return lang === "fr" ? levelInfo.current.name.fr : levelInfo.current.name.en
                })()}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#8E44AD]/5 to-[#8E44AD]/10 rounded-xl p-6 border border-[#8E44AD]/20">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-6 w-6 text-[#8E44AD]" />
                <span className="text-sm font-medium text-[#8E44AD]">{t("Cette semaine", "This week")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{mockStats.weeklyPoints}</div>
              <div className="text-xs text-muted-foreground">{t("points gagnés", "points earned")}</div>
            </div>
          </div>
        </section>

        {/* CEFR Progress to Next Level */}
        <section className="mb-8">
          <div className="bg-card border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-foreground">
                  {(() => {
                    const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                    const nextLevel = levelInfo.next?.code || "C2+"
                    return `${t("Progression vers", "Progress to")} ${nextLevel}`
                  })()}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {(() => {
                    const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                    const nextLevelPoints = levelInfo.next?.pointsRequired || mockStats.totalPoints + 100
                    return `${mockStats.totalPoints}/${nextLevelPoints} points`
                  })()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  className="text-white"
                  style={{ backgroundColor: getCurrentCEFRLevel(mockStats.totalPoints).current.color }}
                >
                  {mockStats.currentCEFRLevel}.{mockStats.cefrSubLevel}
                </Badge>
                <Button variant="outline" size="sm" asChild>
                  <a href="/test-niveau">
                    <Target className="h-4 w-4 mr-2" />
                    {t("Test de niveau", "Level Test")}
                  </a>
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Progress
                value={(() => {
                  const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                  const currentLevelPoints = levelInfo.current.pointsRequired
                  const nextLevelPoints = levelInfo.next?.pointsRequired || mockStats.totalPoints + 100
                  return ((mockStats.totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100
                })()}
                className="h-3"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{mockStats.currentCEFRLevel}.{mockStats.cefrSubLevel}</span>
                <span>{getCurrentCEFRLevel(mockStats.totalPoints).next?.code || "C2+"}</span>
              </div>
            </div>

            {/* Integration Notice */}
            <div className="mt-4 p-3 bg-[#007BFF]/5 border border-[#007BFF]/20 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <Lightbulb className="h-4 w-4 text-[#007BFF]" />
                <span className="text-[#007BFF] font-medium">
                  {t("Nouveau !", "New!")}
                </span>
                <span className="text-muted-foreground">
                  {t("Vos résultats de test de niveau sont maintenant intégrés à vos réussites",
                      "Your level test results are now integrated with your achievements")}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* New Tab System */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="progres">{t("Progrès", "Progress")}</TabsTrigger>
            <TabsTrigger value="reussite">{t("Réussite", "Success")}</TabsTrigger>
            <TabsTrigger value="points">{t("Points Accumulés", "Accumulated Points")}</TabsTrigger>
            <TabsTrigger value="performance">{t("Performance", "Performance")}</TabsTrigger>
            <TabsTrigger value="niveau">{t("Niveau", "Level")}</TabsTrigger>
            <TabsTrigger value="apprentissage">{t("Apprentissage", "Learning")}</TabsTrigger>
          </TabsList>

          {/* Progrès Tab */}
          <TabsContent value="progres" className="mt-6">
            <div className="space-y-6">
              {/* Progress Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#2ECC71]" />
                    {t("Évolution CECRL", "CEFR Evolution")}
                  </CardTitle>
                  <CardDescription>
                    {t("Votre progression à travers les niveaux CECRL", "Your progression through CEFR levels")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Simple progress visualization */}
                  <div className="space-y-4">
                    {mockProgressData.map((data, index) => (
                      <div key={data.month} className="flex items-center gap-4">
                        <div className="w-12 text-sm text-muted-foreground">{data.month}</div>
                        <div className="flex-1">
                          <Progress value={data.score} className="h-3" />
                        </div>
                        <div className="w-12 text-sm font-medium">{data.score}%</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Strengths and Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#2ECC71]">
                      <ArrowUp className="h-5 w-5" />
                      {t("Points forts", "Strengths")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockStrengths.map((strength, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-[#2ECC71]/5 rounded-lg border border-[#2ECC71]/20">
                        <div>
                          <div className="font-medium text-foreground">{strength.area}</div>
                          <div className="text-sm text-muted-foreground">{strength.score}% {t("de réussite", "success rate")}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          {strength.trend === "up" && <ArrowUp className="h-4 w-4 text-[#2ECC71]" />}
                          <Badge className="bg-[#2ECC71] text-white">{strength.score}%</Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Weaknesses */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#E74C3C]">
                      <ArrowDown className="h-5 w-5" />
                      {t("Points faibles", "Weaknesses")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockWeaknesses.map((weakness, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-[#E74C3C]/5 rounded-lg border border-[#E74C3C]/20">
                        <div>
                          <div className="font-medium text-foreground">{weakness.area}</div>
                          <div className="text-sm text-muted-foreground">{weakness.score}% {t("de réussite", "success rate")}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          {weakness.trend === "down" && <ArrowDown className="h-4 w-4 text-[#E74C3C]" />}
                          {weakness.trend === "up" && <ArrowUp className="h-4 w-4 text-[#2ECC71]" />}
                          <Badge variant="outline" className="border-[#E74C3C] text-[#E74C3C]">{weakness.score}%</Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Réussite Tab */}
          <TabsContent value="reussite" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-[#F39C12]" />
                    {t("Tests réussis (80%+)", "Successful Tests (80%+)")}
                  </CardTitle>
                  <CardDescription>
                    {t("Tous vos tests avec un score de 80% ou plus", "All your tests with 80% or higher score")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockSuccessfulTests.map((test) => (
                      <div key={test.id} className="p-4 border rounded-lg bg-card hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-foreground">{test.name}</h4>
                              <Badge
                                className="text-white text-xs"
                                style={{ backgroundColor: cefrLevels.find(l => l.code === test.cefrLevel)?.color }}
                              >
                                {test.cefrLevel}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              {test.skillArea} • {new Date(test.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
                            </p>
                          </div>
                          <Badge className="bg-[#2ECC71] text-white">
                            {test.score}%
                          </Badge>
                        </div>
                        <div className="mb-3">
                          <Progress value={test.score} className="h-2" />
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            {t("Refaire", "Retake")}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Award className="h-4 w-4 mr-2" />
                            {t("Certificat", "Certificate")}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Points Accumulés Tab */}
          <TabsContent value="points" className="mt-6">
            <div className="space-y-6">
              {/* Total Points Display */}
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-4xl font-bold text-[#F39C12] mb-2">
                    {mockStats.totalPoints}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {t("Points totaux accumulés", "Total Points Accumulated")}
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Points History */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-[#007BFF]" />
                    {t("Historique des points", "Points History")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockPointsHistory.map((entry, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium text-foreground">{entry.activity}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(entry.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-[#F39C12]" />
                          <span className="font-bold text-[#F39C12]">+{entry.points}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="mt-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Score moyen", "Average Score")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{mockPerformanceMetrics.averageScore}%</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Amélioration", "Improvement")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold text-[#2ECC71]">+{mockPerformanceMetrics.improvementTrend}%</div>
                      <ArrowUp className="h-4 w-4 text-[#2ECC71]" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Tests complétés", "Tests Completed")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{mockPerformanceMetrics.testsCompleted}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Taux de réussite", "Success Rate")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-[#2ECC71]">{mockPerformanceMetrics.successRate}%</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>{t("Comparaison avec la moyenne", "Platform Comparison")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>{t("Votre score", "Your Score")}</span>
                        <span className="font-medium">{mockPerformanceMetrics.averageScore}%</span>
                      </div>
                      <Progress value={mockPerformanceMetrics.averageScore} className="h-3" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>{t("Moyenne plateforme", "Platform Average")}</span>
                        <span className="font-medium">{mockPerformanceMetrics.platformAverage}%</span>
                      </div>
                      <Progress value={mockPerformanceMetrics.platformAverage} className="h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* CEFR Niveau Tab */}
          <TabsContent value="niveau" className="mt-6">
            <div className="space-y-6">
              {/* Current CEFR Level Display */}
              <Card className="text-center">
                <CardHeader>
                  <div
                    className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${getCurrentCEFRLevel(mockStats.totalPoints).current.color}, ${getCurrentCEFRLevel(mockStats.totalPoints).current.color}dd)`
                    }}
                  >
                    <BookOpen className="h-12 w-12 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-foreground">
                    {mockStats.currentCEFRLevel}.{mockStats.cefrSubLevel}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {(() => {
                      const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                      return lang === "fr" ? levelInfo.current.name.fr : levelInfo.current.name.en
                    })()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>{t("Progression vers", "Progress to")} {getCurrentCEFRLevel(mockStats.totalPoints).next?.code || "C2+"}</span>
                        <span>
                          {mockStats.totalPoints}/{getCurrentCEFRLevel(mockStats.totalPoints).next?.pointsRequired || mockStats.totalPoints + 100}
                        </span>
                      </div>
                      <Progress
                        value={(() => {
                          const levelInfo = getCurrentCEFRLevel(mockStats.totalPoints)
                          const currentLevelPoints = levelInfo.current.pointsRequired
                          const nextLevelPoints = levelInfo.next?.pointsRequired || mockStats.totalPoints + 100
                          return ((mockStats.totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100
                        })()}
                        className="h-3"
                      />
                    </div>
                    <div className="flex items-center justify-center gap-4">
                      <Button variant="outline" asChild>
                        <a href="/test-niveau">
                          <Target className="h-4 w-4 mr-2" />
                          {t("Passer un test de niveau", "Take Level Test")}
                        </a>
                      </Button>
                      <Button variant="outline">
                        <Award className="h-4 w-4 mr-2" />
                        {t("Voir certificat", "View Certificate")}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CEFR Level Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {cefrLevels.map((level, index) => {
                  const isCurrentLevel = level.code === mockStats.currentCEFRLevel
                  const isCompleted = mockStats.totalPoints >= level.pointsRequired
                  const isNext = level.code === getCurrentCEFRLevel(mockStats.totalPoints).next?.code

                  return (
                    <Card
                      key={level.code}
                      className={`text-center p-4 transition-all duration-200 ${
                        isCurrentLevel ? 'ring-2 ring-offset-2 scale-105' : ''
                      } ${!isCompleted && !isCurrentLevel ? 'opacity-60' : ''}`}
                      style={{
                        '--tw-ring-color': isCurrentLevel ? level.color : 'transparent',
                        borderColor: isCurrentLevel ? level.color : undefined
                      } as React.CSSProperties}
                    >
                      <div
                        className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3"
                        style={{ backgroundColor: `${level.color}20` }}
                      >
                        {isCompleted ? (
                          <CheckCircle className="h-6 w-6" style={{ color: level.color }} />
                        ) : isCurrentLevel ? (
                          <Target className="h-6 w-6" style={{ color: level.color }} />
                        ) : (
                          <Lock className="h-6 w-6 text-muted-foreground" />
                        )}
                      </div>
                      <h3 className="font-bold text-lg text-foreground">{level.code}</h3>
                      <p className="text-xs text-muted-foreground">
                        {lang === "fr" ? level.name.fr : level.name.en}
                      </p>
                      {isCurrentLevel && (
                        <Badge className="mt-2 text-white" style={{ backgroundColor: level.color }}>
                          {t("Actuel", "Current")}
                        </Badge>
                      )}
                      {isNext && !isCurrentLevel && (
                        <Badge variant="outline" className="mt-2" style={{ borderColor: level.color, color: level.color }}>
                          {t("Suivant", "Next")}
                        </Badge>
                      )}
                    </Card>
                  )
                })}
              </div>

              {/* Skill-specific CEFR Levels */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#007BFF]" />
                    {t("Niveaux par compétence", "Skill-specific Levels")}
                  </CardTitle>
                  <CardDescription>
                    {t("Votre niveau CECRL dans chaque compétence linguistique", "Your CEFR level in each language skill")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(mockStats.skillLevels).map(([skill, data]) => {
                      const skillNames = {
                        grammar: { fr: "Grammaire", en: "Grammar" },
                        vocabulary: { fr: "Vocabulaire", en: "Vocabulary" },
                        listening: { fr: "Compréhension orale", en: "Listening" },
                        reading: { fr: "Compréhension écrite", en: "Reading" },
                        speaking: { fr: "Expression orale", en: "Speaking" },
                        writing: { fr: "Expression écrite", en: "Writing" },
                      }

                      return (
                        <div key={skill} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-foreground">
                              {skillNames[skill as keyof typeof skillNames][lang as keyof typeof skillNames[typeof skill]]}
                            </span>
                            <Badge variant="outline">
                              {data.level}.{data.subLevel}
                            </Badge>
                          </div>
                          <Progress value={data.progress} className="h-2" />
                          <div className="text-xs text-muted-foreground mt-1">
                            {data.progress}% {t("vers", "to")} {data.level}.{Math.min(3, data.subLevel + 1)}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          {/* Apprentissage Tab */}
          <TabsContent value="apprentissage" className="mt-6">
            <div className="space-y-6">
              {/* Learning Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Temps total", "Total Time")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{mockLearningAnalytics.totalTimeSpent}h</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Série actuelle", "Current Streak")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold text-[#E74C3C]">{mockLearningAnalytics.currentStreak}</div>
                      <Flame className="h-5 w-5 text-[#E74C3C]" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Record de série", "Longest Streak")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{mockLearningAnalytics.longestStreak} {t("jours", "days")}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {t("Moyenne hebdo", "Weekly Average")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{mockLearningAnalytics.weeklyAverage}h</div>
                  </CardContent>
                </Card>
              </div>

              {/* Subject Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#007BFF]" />
                    {t("Répartition par matière", "Subject Distribution")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockLearningAnalytics.subjectDistribution.map((subject, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{subject.subject}</span>
                          <span className="text-muted-foreground">{subject.hours}h ({subject.percentage}%)</span>
                        </div>
                        <Progress value={subject.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CEFR-Aware AI Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-[#8E44AD]" />
                    {t("Recommandations IA CECRL", "CEFR AI Recommendations")}
                  </CardTitle>
                  <CardDescription>
                    {t("Suggestions personnalisées basées sur votre niveau CECRL actuel", "Personalized suggestions based on your current CEFR level")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAIRecommendations.map((recommendation) => (
                      <div key={recommendation.id} className={`p-4 rounded-lg border ${
                        recommendation.priority === "high"
                          ? "border-[#E74C3C]/30 bg-[#E74C3C]/5"
                          : "border-[#F39C12]/30 bg-[#F39C12]/5"
                      }`}>
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Lightbulb className="h-4 w-4 text-[#F39C12]" />
                              <h4 className="font-semibold text-foreground">{recommendation.title}</h4>
                              <Badge variant="outline" className="text-xs">
                                {recommendation.confidence}% {t("confiance", "confidence")}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="secondary" className="text-xs">
                                {t("Actuel", "Current")}: {recommendation.currentLevel}
                              </Badge>
                              <ArrowRight className="h-3 w-3 text-muted-foreground" />
                              <Badge
                                className="text-xs text-white"
                                style={{ backgroundColor: cefrLevels.find(l => l.code === recommendation.cefrTarget)?.color }}
                              >
                                {t("Objectif", "Target")}: {recommendation.cefrTarget}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {recommendation.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            {recommendation.action}
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                          {recommendation.type === "test_recommendation" && (
                            <Button variant="outline" size="sm" asChild>
                              <a href="/test-niveau">
                                <Target className="h-4 w-4 mr-2" />
                                {t("Test", "Test")}
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>


      </main>
    </PageShell>
  )
}
