"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"
import {
  BookOpen,
  FileText,
  Brain,
  ClipboardList,
  Video,
  FileImage,
  ArrowRight,
  Sparkles,
  Target,
  Users,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function ContentCreationPage() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const router = useRouter()
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const contentTypes = [
    {
      id: "course",
      title: t("Cours", "Course"),
      titleEn: "Course",
      description: t(
        "Créez des cours structurés avec leçons, exercices et évaluations",
        "Create structured courses with lessons, exercises and assessments",
      ),
      icon: BookOpen,
      color: "blue",
      features: [
        t("Leçons interactives", "Interactive lessons"),
        t("Exercices pratiques", "Practical exercises"),
        t("Suivi de progression", "Progress tracking"),
        t("Certificats", "Certificates"),
      ],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: "test",
      title: t("Test", "Test"),
      titleEn: "Test",
      description: t(
        "Concevez des tests d'évaluation avec questions variées et correction automatique",
        "Design assessment tests with varied questions and automatic grading",
      ),
      icon: FileText,
      color: "green",
      features: [
        t("Questions multiples", "Multiple questions"),
        t("Correction automatique", "Automatic grading"),
        t("Statistiques détaillées", "Detailed statistics"),
        t("Feedback personnalisé", "Personalized feedback"),
      ],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: "simulation",
      title: t("Simulation TCF/TEF", "TCF/TEF Simulation"),
      titleEn: "TCF/TEF Simulation",
      description: t(
        "Créez des simulations d'examens officiels alimentées par l'IA GPT-5",
        "Create official exam simulations powered by GPT-5 AI",
      ),
      icon: Brain,
      color: "purple",
      features: [
        t("IA GPT-5 intégrée", "Integrated GPT-5 AI"),
        t("Format officiel", "Official format"),
        t("Correction intelligente", "Intelligent grading"),
        t("Analyse approfondie", "In-depth analysis"),
      ],
      gradient: "from-purple-500 to-violet-500",
    },
    {
      id: "test-result",
      title: t("Résultat de Test", "Test Result"),
      titleEn: "Test Result",
      description: t(
        "Créez des modèles de résultats et corrections pour les examens",
        "Create result templates and corrections for exams",
      ),
      icon: ClipboardList,
      color: "orange",
      features: [
        t("Modèles de correction", "Correction templates"),
        t("Barèmes personnalisés", "Custom scoring"),
        t("Rapports détaillés", "Detailed reports"),
        t("Certificats officiels", "Official certificates"),
      ],
      gradient: "from-orange-500 to-red-500",
    },
    {
      id: "note",
      title: t("Note/Document", "Note/Document"),
      titleEn: "Note/Document",
      description: t(
        "Créez des notes de cours, guides et documents de référence",
        "Create course notes, guides and reference documents",
      ),
      icon: FileImage,
      color: "teal",
      features: [
        t("Éditeur riche", "Rich editor"),
        t("Médias intégrés", "Integrated media"),
        t("Organisation par thème", "Theme organization"),
        t("Téléchargement PDF", "PDF download"),
      ],
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      id: "video",
      title: t("Contenu Vidéo", "Video Content"),
      titleEn: "Video Content",
      description: t(
        "Créez des leçons vidéo interactives avec sous-titres et exercices",
        "Create interactive video lessons with subtitles and exercises",
      ),
      icon: Video,
      color: "pink",
      features: [
        t("Vidéos HD", "HD videos"),
        t("Sous-titres multilingues", "Multilingual subtitles"),
        t("Exercices intégrés", "Integrated exercises"),
        t("Chapitres interactifs", "Interactive chapters"),
      ],
      gradient: "from-pink-500 to-rose-500",
    },
  ]

  const handleTypeSelect = (typeId: string) => {
    setSelectedType(typeId)
    router.push(`/admin/content/upload?type=${typeId}`)
  }

  return (
    <div className={cn("min-h-screen p-6", theme === "dark" ? "bg-gray-950" : "bg-gray-50")}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className={cn("text-4xl font-bold", theme === "dark" ? "text-white" : "text-gray-900")}>
              {t("Créer du Contenu", "Create Content")}
            </h1>
          </div>
          <p className={cn("text-lg max-w-3xl mx-auto", theme === "dark" ? "text-gray-400" : "text-gray-600")}>
            {t(
              "Choisissez le type de contenu que vous souhaitez créer pour enrichir l'expérience d'apprentissage de vos utilisateurs",
              "Choose the type of content you want to create to enrich your users' learning experience",
            )}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className={cn(theme === "dark" ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200")}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className={cn("text-2xl font-bold", theme === "dark" ? "text-white" : "text-gray-900")}>12,847</p>
                  <p className={cn("text-sm", theme === "dark" ? "text-gray-400" : "text-gray-600")}>
                    {t("Utilisateurs actifs", "Active users")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={cn(theme === "dark" ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200")}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className={cn("text-2xl font-bold", theme === "dark" ? "text-white" : "text-gray-900")}>23</p>
                  <p className={cn("text-sm", theme === "dark" ? "text-gray-400" : "text-gray-600")}>
                    {t("Managers actifs", "Active managers")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={cn(theme === "dark" ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200")}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className={cn("text-2xl font-bold", theme === "dark" ? "text-white" : "text-gray-900")}>156</p>
                  <p className={cn("text-sm", theme === "dark" ? "text-gray-400" : "text-gray-600")}>
                    {t("Contenus créés", "Content created")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Type Selection */}
        <div className="space-y-6">
          <h2 className={cn("text-2xl font-semibold text-center", theme === "dark" ? "text-white" : "text-gray-900")}>
            {t("Sélectionnez le type de contenu", "Select content type")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentTypes.map((type) => {
              const IconComponent = type.icon
              return (
                <Card
                  key={type.id}
                  className={cn(
                    "cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl group",
                    theme === "dark"
                      ? "bg-gray-900 border-gray-800 hover:border-gray-700"
                      : "bg-white border-gray-200 hover:border-gray-300",
                    selectedType === type.id && "ring-2 ring-blue-500",
                  )}
                  onClick={() => handleTypeSelect(type.id)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className={cn("p-3 rounded-xl bg-gradient-to-r", type.gradient)}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <ArrowRight
                        className={cn(
                          "w-5 h-5 transition-transform group-hover:translate-x-1",
                          theme === "dark" ? "text-gray-400" : "text-gray-500",
                        )}
                      />
                    </div>
                    <CardTitle className={cn("text-xl", theme === "dark" ? "text-white" : "text-gray-900")}>
                      {type.title}
                    </CardTitle>
                    <CardDescription className={cn(theme === "dark" ? "text-gray-400" : "text-gray-600")}>
                      {type.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className={cn("text-sm font-medium", theme === "dark" ? "text-gray-300" : "text-gray-700")}>
                        {t("Fonctionnalités incluses:", "Included features:")}
                      </p>
                      <ul className="space-y-1">
                        {type.features.map((feature, index) => (
                          <li
                            key={index}
                            className={cn(
                              "text-sm flex items-center space-x-2",
                              theme === "dark" ? "text-gray-400" : "text-gray-600",
                            )}
                          >
                            <div className={cn("w-1.5 h-1.5 rounded-full bg-gradient-to-r", type.gradient)} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* AI-Powered Notice */}
        <Card
          className={cn(
            "border-2 border-dashed",
            theme === "dark" ? "bg-gray-900/50 border-gray-700" : "bg-gray-50 border-gray-300",
          )}
        >
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Brain className="w-8 h-8 text-purple-500" />
              <Sparkles className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className={cn("text-xl font-semibold mb-2", theme === "dark" ? "text-white" : "text-gray-900")}>
              {t("Création Assistée par IA", "AI-Assisted Creation")}
            </h3>
            <p className={cn("text-sm max-w-2xl mx-auto", theme === "dark" ? "text-gray-400" : "text-gray-600")}>
              {t(
                "Notre système d'IA GPT-5 analysera automatiquement vos fichiers et vidéos pour créer du contenu optimisé, générer des questions pertinentes et proposer des exercices adaptés au niveau de vos apprenants.",
                "Our GPT-5 AI system will automatically analyze your files and videos to create optimized content, generate relevant questions and suggest exercises adapted to your learners' level.",
              )}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
