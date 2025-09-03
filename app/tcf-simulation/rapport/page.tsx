"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft,
  Download,
  Share2,
  Trophy,
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  Headphones,
  PenTool,
  MessageCircle,
  GraduationCap,
  FileText,
  Star,
  BarChart3,
  Award,
  Lightbulb,
  ArrowRight,
  Zap
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import Link from "next/link"
import Image from "next/image"

// Mock detailed results data
const examResults = {
  overall: {
    level: "B2",
    score: 85,
    percentile: 78,
    timeUsed: 2700, // seconds
    totalTime: 3600,
    passed: true
  },
  sections: [
    {
      id: "comprehension_orale",
      name: { fr: "Compréhension orale", en: "Listening Comprehension" },
      icon: Headphones,
      score: 88,
      maxScore: 100,
      timeUsed: 900,
      timeAllocated: 1200,
      correct: 22,
      total: 25,
      level: "B2",
      color: "#007BFF",
      strengths: [
        { fr: "Dialogue informel", en: "Informal dialogue" },
        { fr: "Instructions simples", en: "Simple instructions" }
      ],
      weaknesses: [
        { fr: "Accent régional", en: "Regional accent" },
        { fr: "Vitesse rapide", en: "Fast pace" }
      ]
    },
    {
      id: "comprehension_ecrite",
      name: { fr: "Compréhension écrite", en: "Reading Comprehension" },
      icon: FileText,
      score: 82,
      maxScore: 100,
      timeUsed: 1080,
      timeAllocated: 1200,
      correct: 28,
      total: 35,
      level: "B2",
      color: "#16A085",
      strengths: [
        { fr: "Textes informatifs", en: "Informative texts" },
        { fr: "Vocabulaire quotidien", en: "Daily vocabulary" }
      ],
      weaknesses: [
        { fr: "Textes argumentatifs", en: "Argumentative texts" },
        { fr: "Implicites culturels", en: "Cultural implications" }
      ]
    },
    {
      id: "grammaire",
      name: { fr: "Grammaire", en: "Grammar" },
      icon: GraduationCap,
      score: 90,
      maxScore: 100,
      timeUsed: 480,
      timeAllocated: 600,
      correct: 27,
      total: 30,
      level: "B2+",
      color: "#8E44AD",
      strengths: [
        { fr: "Temps verbaux", en: "Verb tenses" },
        { fr: "Accord des participes", en: "Participle agreement" }
      ],
      weaknesses: [
        { fr: "Subjonctif", en: "Subjunctive mood" }
      ]
    },
    {
      id: "vocabulaire",
      name: { fr: "Vocabulaire", en: "Vocabulary" },
      icon: BookOpen,
      score: 78,
      maxScore: 100,
      timeUsed: 240,
      timeAllocated: 300,
      correct: 8,
      total: 10,
      level: "B1+",
      color: "#2ECC71",
      strengths: [
        { fr: "Vocabulaire de base", en: "Basic vocabulary" }
      ],
      weaknesses: [
        { fr: "Expressions idiomatiques", en: "Idiomatic expressions" },
        { fr: "Registre soutenu", en: "Formal register" }
      ]
    }
  ],
  recommendations: [
    {
      priority: "high",
      skill: { fr: "Expression idiomatique", en: "Idiomatic expressions" },
      description: { 
        fr: "Travaillez les expressions courantes pour enrichir votre vocabulaire",
        en: "Work on common expressions to enrich your vocabulary"
      },
      resources: [
        { fr: "Cours: Expressions françaises", en: "Course: French Expressions" },
        { fr: "Exercices quotidiens", en: "Daily exercises" }
      ]
    },
    {
      priority: "medium",
      skill: { fr: "Compréhension accents", en: "Accent comprehension" },
      description: { 
        fr: "Exposez-vous à différents accents francophones",
        en: "Expose yourself to different French accents"
      },
      resources: [
        { fr: "Podcasts régionaux", en: "Regional podcasts" },
        { fr: "Films sous-titrés", en: "Subtitled movies" }
      ]
    },
    {
      priority: "low",
      skill: { fr: "Subjonctif", en: "Subjunctive mood" },
      description: { 
        fr: "Révisez les règles du subjonctif avec des exercices pratiques",
        en: "Review subjunctive rules with practical exercises"
      },
      resources: [
        { fr: "Leçon: Mode subjonctif", en: "Lesson: Subjunctive mood" },
        { fr: "Quiz interactifs", en: "Interactive quizzes" }
      ]
    }
  ],
  nextSteps: [
    {
      title: { fr: "Cours recommandé", en: "Recommended course" },
      subtitle: { fr: "Expression orale B2", en: "Oral Expression B2" },
      duration: "4 semaines",
      color: "#E74C3C"
    },
    {
      title: { fr: "Test de suivi", en: "Follow-up test" },
      subtitle: { fr: "Dans 2 semaines", en: "In 2 weeks" },
      duration: "45 min",
      color: "#007BFF"
    }
  ]
}

export default function RapportPage() {
  // Cache busting: Updated button styles - 2025-08-28
  const { lang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "#E74C3C"
      case "medium": return "#F39C12"
      case "low": return "#2ECC71"
      default: return "#6B7280"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high": return t("Haute priorité", "High priority")
      case "medium": return t("Priorité moyenne", "Medium priority")
      case "low": return t("Basse priorité", "Low priority")
      default: return priority
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative overflow-hidden">
        {/* Top gradient bar */}
        <div className="h-1 bg-gradient-to-r from-[#2ECC71] via-[#F39C12] to-[#E74C3C]"></div>
        
        {/* Main header background */}
        <div className="bg-gradient-to-r from-[#8E44AD] to-[#6C3483] text-white py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/tcf-simulation">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-white hover:bg-white/10 transition-all duration-200 bg-transparent"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    {t("Retour", "Back")}
                  </Button>
                </Link>
                <div className="ml-2">
                  <h1 className="text-3xl font-bold tracking-tight">
                    {t("Rapport détaillé", "Detailed Report")}
                  </h1>
                  <p className="text-white/90 text-base mt-1">
                    {t("Analyse complète de vos performances", "Complete analysis of your performance")}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-white border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-200 shadow-sm"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: t("Rapport TCF/TEF", "TCF/TEF Report"),
                        text: t("Consultez mon rapport détaillé", "Check out my detailed report"),
                        url: window.location.href
                      })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                      // You could add a toast notification here
                    }
                  }}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  {t("Partager", "Share")}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-white border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-200 shadow-sm"
                  onClick={() => {
                    // Generate and download PDF functionality
                    const element = document.createElement('a')
                    element.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('TCF/TEF Report')
                    element.download = 'tcf-tef-report.pdf'
                    element.click()
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  {t("Télécharger", "Download")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Overall Results */}
        <section className="mb-8">
          <Card className="overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#2ECC71] via-[#F39C12] to-[#E74C3C]" />
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center lg:col-span-1">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-[#007BFF]/10 rounded-full mb-4">
                    <Trophy className="h-10 w-10 text-[#007BFF]" />
                  </div>
                  <div className="text-4xl font-bold text-[#007BFF] mb-2">
                    {examResults.overall.level}
                  </div>
                  <div className="text-muted-foreground">
                    {t("Niveau CECRL", "CEFR Level")}
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2ECC71] mb-2">
                    {examResults.overall.score}%
                  </div>
                  <div className="text-muted-foreground mb-2">
                    {t("Score global", "Overall Score")}
                  </div>
                  <Progress value={examResults.overall.score} className="h-2" />
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-[#8E44AD] mb-2">
                    {examResults.overall.percentile}%
                  </div>
                  <div className="text-muted-foreground">
                    {t("Percentile", "Percentile")}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {t("Meilleur que 78% des candidats", "Better than 78% of candidates")}
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-[#F39C12] mb-2">
                    {formatTime(examResults.overall.timeUsed)}
                  </div>
                  <div className="text-muted-foreground">
                    {t("Temps utilisé", "Time Used")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    / {formatTime(examResults.overall.totalTime)}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-center gap-3">
                  {examResults.overall.passed ? (
                    <>
                      <CheckCircle className="h-6 w-6 text-[#2ECC71]" />
                      <span className="text-lg font-semibold text-[#2ECC71]">
                        {t("Niveau validé", "Level validated")}
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-6 w-6 text-[#F39C12]" />
                      <span className="text-lg font-semibold text-[#F39C12]">
                        {t("Niveau non atteint", "Level not reached")}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section Details */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">
            {t("Résultats par section", "Results by section")}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {examResults.sections.map((section) => {
              const Icon = section.icon
              const scorePercentage = (section.score / section.maxScore) * 100
              const correctPercentage = (section.correct / section.total) * 100
              
              return (
                <Card key={section.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${section.color}20` }}
                        >
                          <Icon className="h-5 w-5" style={{ color: section.color }} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {lang === "fr" ? section.name.fr : section.name.en}
                          </CardTitle>
                          <Badge variant="outline" style={{ color: section.color, borderColor: section.color + "40" }}>
                            {section.level}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold" style={{ color: section.color }}>
                          {section.score}%
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {section.correct}/{section.total}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-4">
                      {/* Progress */}
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{t("Réussite", "Success")}</span>
                          <span>{correctPercentage.toFixed(0)}%</span>
                        </div>
                        <Progress value={correctPercentage} className="h-2" />
                      </div>

                      {/* Time */}
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{t("Temps utilisé", "Time used")}</span>
                          <span>{formatTime(section.timeUsed)} / {formatTime(section.timeAllocated)}</span>
                        </div>
                        <Progress 
                          value={(section.timeUsed / section.timeAllocated) * 100} 
                          className="h-2" 
                        />
                      </div>

                      {/* Strengths */}
                      <div>
                        <h4 className="text-sm font-medium text-[#2ECC71] mb-2 flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          {t("Points forts", "Strengths")}
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {section.strengths.map((strength, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-[#2ECC71] rounded-full" />
                              {lang === "fr" ? strength.fr : strength.en}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Weaknesses */}
                      <div>
                        <h4 className="text-sm font-medium text-[#F39C12] mb-2 flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          {t("À améliorer", "To improve")}
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {section.weaknesses.map((weakness, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-[#F39C12] rounded-full" />
                              {lang === "fr" ? weakness.fr : weakness.en}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* AI Recommendations */}
        <section className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#8E44AD]/10 rounded-lg">
              <Lightbulb className="h-6 w-6 text-[#8E44AD]" />
            </div>
            <h2 className="text-2xl font-bold">
              {t("Recommandations IA", "AI Recommendations")}
            </h2>
          </div>

          <div className="space-y-4">
            {examResults.recommendations.map((rec, index) => (
              <Card key={index} className="hover:shadow-md transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div 
                      className="p-2 rounded-full text-white text-sm font-bold"
                      style={{ backgroundColor: getPriorityColor(rec.priority) }}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">
                          {lang === "fr" ? rec.skill.fr : rec.skill.en}
                        </h3>
                        <Badge 
                          variant="outline"
                          style={{ 
                            color: getPriorityColor(rec.priority),
                            borderColor: getPriorityColor(rec.priority) + "40"
                          }}
                        >
                          {getPriorityLabel(rec.priority)}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">
                        {lang === "fr" ? rec.description.fr : rec.description.en}
                      </p>
                      <div>
                        <h4 className="text-sm font-medium mb-2">
                          {t("Ressources recommandées:", "Recommended resources:")}
                        </h4>
                        <ul className="space-y-1">
                          {rec.resources.map((resource, resIndex) => (
                            <li key={resIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <ArrowRight className="h-3 w-3 text-[#007BFF]" />
                              {lang === "fr" ? resource.fr : resource.en}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">
            {t("Prochaines étapes", "Next Steps")}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {examResults.nextSteps.map((step, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: `${step.color}20` }}
                    >
                      <Zap className="h-6 w-6" style={{ color: step.color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        {lang === "fr" ? step.title.fr : step.title.en}
                      </h3>
                      <p className="text-muted-foreground">
                        {lang === "fr" ? step.subtitle.fr : step.subtitle.en}
                      </p>
                      <div className="text-sm text-muted-foreground mt-1">
                        {step.duration}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Actions */}
        <section className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/cours">
              <Button size="lg" className="gap-2">
                <BookOpen className="h-5 w-5" />
                {t("Voir les cours recommandés", "View recommended courses")}
              </Button>
            </Link>
            <Link href="/test-niveau">
              <Button variant="outline" size="lg" className="gap-2">
                <Target className="h-5 w-5" />
                {t("Passer un autre test", "Take another test")}
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
