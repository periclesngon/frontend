"use client"

import { useState } from "react"
import PageShell from "@/components/page-shell"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
} from "lucide-react"
import { useLang } from "@/components/language-provider"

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

const mockStats = {
  totalPoints: 85,
  totalAchievements: mockAchievements.filter((a) => a.unlocked).length,
  totalPossible: mockAchievements.length,
  currentLevel: 3,
  nextLevelPoints: 100,
  currentRank: "Bronze",
  nextRank: "Silver",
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
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const filteredAchievements =
    selectedCategory === "all" ? mockAchievements : mockAchievements.filter((a) => a.category === selectedCategory)

  const getRarityLabel = (rarity: string) => {
    const labels = {
      common: t("Commun", "Common"),
      uncommon: t("Peu commun", "Uncommon"),
      rare: t("Rare", "Rare"),
      epic: t("Épique", "Epic"),
      legendary: t("Légendaire", "Legendary"),
    }
    return labels[rarity as keyof typeof labels] || rarity
  }

  const getCategoryLabel = (category: string) => {
    const labels = {
      beginner: t("Débutant", "Beginner"),
      performance: t("Performance", "Performance"),
      consistency: t("Régularité", "Consistency"),
      mastery: t("Maîtrise", "Mastery"),
      social: t("Social", "Social"),
      learning: t("Apprentissage", "Learning"),
    }
    return labels[category as keyof typeof labels] || category
  }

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

        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#F39C12]/5 to-[#F39C12]/10 rounded-xl p-6 border border-[#F39C12]/20">
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="h-6 w-6 text-[#F39C12]" />
                <span className="text-sm font-medium text-[#F39C12]">{t("Points totaux", "Total Points")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{mockStats.totalPoints}</div>
              <div className="text-xs text-muted-foreground">
                {mockStats.nextLevelPoints - mockStats.totalPoints} {t("pour le niveau suivant", "to next level")}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#2ECC71]/5 to-[#2ECC71]/10 rounded-xl p-6 border border-[#2ECC71]/20">
              <div className="flex items-center gap-3 mb-2">
                <Medal className="h-6 w-6 text-[#2ECC71]" />
                <span className="text-sm font-medium text-[#2ECC71]">{t("Réussites", "Achievements")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {mockStats.totalAchievements}/{mockStats.totalPossible}
              </div>
              <div className="text-xs text-muted-foreground">
                {Math.round((mockStats.totalAchievements / mockStats.totalPossible) * 100)}%{" "}
                {t("complété", "completed")}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#007BFF]/5 to-[#007BFF]/10 rounded-xl p-6 border border-[#007BFF]/20">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="h-6 w-6 text-[#007BFF]" />
                <span className="text-sm font-medium text-[#007BFF]">{t("Niveau", "Level")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{mockStats.currentLevel}</div>
              <div className="text-xs text-muted-foreground">
                {t("Rang", "Rank")}: {mockStats.currentRank}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#8E44AD]/5 to-[#8E44AD]/10 rounded-xl p-6 border border-[#8E44AD]/20">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-6 w-6 text-[#8E44AD]" />
                <span className="text-sm font-medium text-[#8E44AD]">{t("Cette semaine", "This week")}</span>
              </div>
              <div className="text-2xl font-bold text-foreground">15</div>
              <div className="text-xs text-muted-foreground">{t("points gagnés", "points earned")}</div>
            </div>
          </div>
        </section>

        {/* Progress to Next Level */}
        <section className="mb-8">
          <div className="bg-card border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-foreground">
                  {t("Progression vers", "Progress to")} {mockStats.nextRank}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {mockStats.totalPoints}/{mockStats.nextLevelPoints} points
                </p>
              </div>
              <Badge className="bg-[#007BFF] text-white">
                {t("Niveau", "Level")} {mockStats.currentLevel}
              </Badge>
            </div>
            <Progress value={(mockStats.totalPoints / mockStats.nextLevelPoints) * 100} className="h-3" />
          </div>
        </section>

        {/* Achievement Categories */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="all">{t("Tous", "All")}</TabsTrigger>
            <TabsTrigger value="beginner">{t("Débutant", "Beginner")}</TabsTrigger>
            <TabsTrigger value="performance">{t("Performance", "Performance")}</TabsTrigger>
            <TabsTrigger value="consistency">{t("Régularité", "Consistency")}</TabsTrigger>
            <TabsTrigger value="mastery">{t("Maîtrise", "Mastery")}</TabsTrigger>
            <TabsTrigger value="social">{t("Social", "Social")}</TabsTrigger>
            <TabsTrigger value="learning">{t("Apprentissage", "Learning")}</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((achievement) => {
                const Icon = achievement.icon
                const isUnlocked = achievement.unlocked
                const hasProgress = achievement.progress !== undefined

                return (
                  <div
                    key={achievement.id}
                    className={`relative rounded-xl border p-6 transition-all duration-200 ${
                      isUnlocked ? "bg-card hover:shadow-lg" : "bg-muted/50"
                    }`}
                  >
                    {/* Rarity indicator */}
                    <div
                      className="absolute top-0 left-0 w-full h-1 rounded-t-xl"
                      style={{ backgroundColor: rarityColors[achievement.rarity as keyof typeof rarityColors] }}
                    />

                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`p-3 rounded-xl ${isUnlocked ? "opacity-100" : "opacity-50"}`}
                        style={{ backgroundColor: `${achievement.color}20` }}
                      >
                        <Icon className="h-6 w-6" style={{ color: achievement.color }} />
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge
                          variant="outline"
                          className="text-xs"
                          style={{
                            borderColor: rarityColors[achievement.rarity as keyof typeof rarityColors],
                            color: rarityColors[achievement.rarity as keyof typeof rarityColors],
                          }}
                        >
                          {getRarityLabel(achievement.rarity)}
                        </Badge>
                        {isUnlocked ? (
                          <CheckCircle className="h-5 w-5 text-[#2ECC71]" />
                        ) : (
                          <Lock className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>

                    <h3
                      className={`font-semibold text-lg mb-2 ${isUnlocked ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {lang === "fr" ? achievement.title : achievement.titleEn}
                    </h3>

                    <p className={`text-sm mb-4 ${isUnlocked ? "text-muted-foreground" : "text-muted-foreground/70"}`}>
                      {lang === "fr" ? achievement.description : achievement.descriptionEn}
                    </p>

                    {hasProgress && !isUnlocked && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">{t("Progression", "Progress")}</span>
                          <span className="font-medium text-foreground">
                            {achievement.progress}/{achievement.maxProgress}
                          </span>
                        </div>
                        <Progress value={(achievement.progress! / achievement.maxProgress!) * 100} className="h-2" />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {getCategoryLabel(achievement.category)}
                        </Badge>
                        <div className="flex items-center gap-1 text-[#F39C12]">
                          <Star className="h-3 w-3 fill-current" />
                          <span className="text-xs font-medium">{achievement.points}</span>
                        </div>
                      </div>
                      {isUnlocked && achievement.unlockedAt && (
                        <div className="text-xs text-muted-foreground">
                          {new Date(achievement.unlockedAt).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Recent Achievements */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold font-[var(--font-poppins)] mb-6 text-foreground">
            {t("Réussites récentes", "Recent achievements")}
          </h2>
          <div className="space-y-4">
            {mockAchievements
              .filter((a) => a.unlocked && a.unlockedAt)
              .sort((a, b) => new Date(b.unlockedAt!).getTime() - new Date(a.unlockedAt!).getTime())
              .slice(0, 3)
              .map((achievement) => {
                const Icon = achievement.icon
                return (
                  <div key={achievement.id} className="flex items-center gap-4 p-4 bg-card border rounded-lg">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: `${achievement.color}20` }}>
                      <Icon className="h-5 w-5" style={{ color: achievement.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">
                        {lang === "fr" ? achievement.title : achievement.titleEn}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {lang === "fr" ? achievement.description : achievement.descriptionEn}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-[#F39C12] mb-1">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="font-medium">+{achievement.points}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(achievement.unlockedAt!).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </section>
      </main>
    </PageShell>
  )
}
