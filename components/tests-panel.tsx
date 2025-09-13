"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Clock, 
  Target, 
  TrendingUp, 
  Play, 
  Trophy, 
  Star,
  BookOpen,
  ArrowRight,
  Zap,
  Users,
  Timer,
  Award,
  BarChart3
} from "lucide-react"
import { useLang } from "./language-provider"

const testStats = [
  {
    id: "daily-progress",
    title: { fr: "Progression quotidienne", en: "Daily Progress" },
    value: "0/0",
    unit: { fr: "min", en: "min" },
    progress: 0,
    icon: Target,
    color: "#2ECC71",
    bgColor: "from-green-500/10 to-emerald-500/10"
  },
  {
    id: "level",
    title: { fr: "Niveau actuel", en: "Current Level" },
    value: "A1",
    unit: { fr: "Débutant", en: "Beginner" },
    progress: 0,
    icon: Award,
    color: "#007BFF",
    bgColor: "from-blue-500/10 to-cyan-500/10"
  },
  {
    id: "xp-week",
    title: { fr: "XP cette semaine", en: "XP this week" },
    value: "0",
    unit: { fr: "XP", en: "XP" },
    progress: 0,
    icon: TrendingUp,
    color: "#F39C12",
    bgColor: "from-orange-500/10 to-yellow-500/10"
  }
]

const quickTests: any[] = []

export default function TestsPanel() {
  const { t, lang } = useLang()
  const [selectedDuration, setSelectedDuration] = useState<15 | 20 | 30>(15)

  return (
    <section id="tests" aria-labelledby="tests-title" className="py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 id="tests-title" className="text-2xl md:text-3xl font-bold font-[var(--font-poppins)] mb-2">
        {t("tests.title")}
      </h2>
          <p className="text-muted-foreground">
            {lang === "fr" 
              ? "Évaluez vos compétences avec nos tests adaptatifs et simulations réalistes"
              : "Assess your skills with our adaptive tests and realistic simulations"
            }
          </p>
        </div>
        <Link href="/tests">
          <Button variant="outline" className="gap-2">
            {t("tests.viewAll")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Progress Stats */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold mb-3">
            {lang === "fr" ? "Vos statistiques" : "Your Statistics"}
          </h3>
          
          {testStats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.id} className={`bg-gradient-to-br ${stat.bgColor} border-opacity-50 hover:shadow-md transition-all duration-300`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div 
                        className="p-2 rounded-lg bg-opacity-20"
                        style={{ backgroundColor: `${stat.color}30` }}
                      >
                        <Icon className="h-4 w-4" style={{ color: stat.color }} />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">
                          {lang === "fr" ? stat.title.fr : stat.title.en}
                        </h4>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold" style={{ color: stat.color }}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {lang === "fr" ? stat.unit.fr : stat.unit.en}
                      </div>
                    </div>
                  </div>
                  <Progress value={stat.progress} className="h-2" />
                </CardContent>
              </Card>
            )
          })}

          {/* Next Lesson Card */}
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium">
                  {lang === "fr" ? "Prochaine leçon" : "Next Lesson"}
                </span>
              </div>
              <h4 className="font-semibold mb-1">
                {lang === "fr" ? "Expression orale B2" : "Oral Expression B2"}
              </h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {lang === "fr" ? "12 minutes" : "12 minutes"}
                </span>
                <Button size="sm" className="bg-purple-500 hover:bg-purple-500/90 text-white">
                  <Play className="h-3 w-3 mr-1" />
                  {lang === "fr" ? "Commencer" : "Start"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Tests Section */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">
              {lang === "fr" ? "Tests rapides" : "Quick Tests"}
            </h3>
            <Link href="/test-niveau">
              <Button variant="outline" className="gap-2">
                <Target className="h-4 w-4" />
                {lang === "fr" ? "Test de niveau" : "Level test"}
              </Button>
            </Link>
        <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {lang === "fr" ? "Durée:" : "Duration:"}
              </span>
              {([15, 20, 30] as const).map((duration) => (
            <button
                  key={duration}
                  onClick={() => setSelectedDuration(duration)}
                  className={`px-3 py-1 rounded-full border text-sm font-medium transition-all ${
                    selectedDuration === duration
                      ? "bg-[#2ECC71] text-black border-[#2ECC71]"
                      : "border-gray-200 dark:border-gray-700 text-foreground hover:bg-muted"
                  }`}
                >
                  {duration} min
            </button>
          ))}
        </div>
          </div>

          {quickTests.length > 0 ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
              {quickTests.map((test) => (
                <Card key={test.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-5">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <Badge 
                          variant="secondary" 
                          className="text-xs font-medium"
                          style={{ backgroundColor: `${test.color}20`, color: test.color }}
                        >
                          {test.type}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-xs text-muted-foreground">
                            {test.popularity}%
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h4 className="font-semibold">
                        {lang === "fr" ? test.title.fr : test.title.en}
                      </h4>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Timer className="h-3 w-3" />
                          {test.duration} min
                        </div>
                        <div className="flex items-center gap-1">
                          <BarChart3 className="h-3 w-3" />
                          {test.level}
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-3 w-3" />
                          {test.questions} Q
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          0
                        </div>
                      </div>

                      {/* Action Button */}
                      <Link href={`/tests?type=${test.type.toLowerCase()}&duration=${test.duration}`}>
                        <Button 
                          className="w-full gap-2 group-hover:scale-105 transition-transform"
                          style={{ backgroundColor: test.color }}
                        >
                          <Play className="h-4 w-4" />
                          {lang === "fr" ? "Commencer" : "Start"}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted/50 rounded-full flex items-center justify-center">
                <Target className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {lang === "fr" ? "Aucun test disponible" : "No tests available"}
              </h3>
              <p className="text-muted-foreground">
                {lang === "fr" ? "Les tests seront bientôt disponibles" : "Tests will be available soon"}
              </p>
            </div>
          )}

          {/* Achievement Banner */}
          <Card className="bg-gradient-to-r from-[#2ECC71]/10 via-blue-500/10 to-purple-500/10 border-[#2ECC71]/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#2ECC71]/20 rounded-full">
                    <Trophy className="h-6 w-6 text-[#2ECC71]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">
                      {lang === "fr" ? "Défi hebdomadaire" : "Weekly Challenge"}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {lang === "fr" 
                        ? "Complétez 3 tests cette semaine pour débloquer le badge Expert"
                        : "Complete 3 tests this week to unlock the Expert badge"
                      }
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[#2ECC71]">0/3</div>
                  <div className="text-xs text-muted-foreground">
                    {lang === "fr" ? "complétés" : "completed"}
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <Progress value={0} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}