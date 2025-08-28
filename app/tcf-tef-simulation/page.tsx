"use client"

import { useState } from "react"
import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Brain,
  Clock,
  Play,
  Award,
  Target,
  BookOpen,
  MessageSquare,
  Zap,
  TrendingUp,
  CheckCircle,
  Search,
  Filter,
  Lock,
  Crown,
  Shield,
  Sparkles,
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import Image from "next/image"
import { useSubscriptionAccess } from "@/components/subscription-access"
import SubscriptionAccess from "@/components/subscription-access"

const simulationTypes = [
  {
    id: "tcf-complete",
    type: "TCF",
    level: "B2",
    levelRange: "A2-C2",
    title: "Simulation TCF Complète",
    titleEn: "Complete TCF Simulation",
    description: "Test complet avec toutes les sections du TCF officiel",
    descriptionEn: "Complete test with all official TCF sections",
    duration: 180,
    sections: 4,
    questions: 76,
    difficulty: 4,
    aiPowered: true,
    requiredTier: "premium", // TCF B2+ requires Premium
    price: "Premium",
    priceEn: "Premium",
    features: [
      "Compréhension orale (29 questions)",
      "Compréhension écrite (29 questions)",
      "Structure de la langue (18 questions)",
      "Correction automatique par IA GPT-5",
      "Feedback personnalisé détaillé",
      "Certificat de réussite",
    ],
    featuresEn: [
      "Listening comprehension (29 questions)",
      "Reading comprehension (29 questions)",
      "Language structure (18 questions)",
      "Automatic correction by AI GPT-5",
      "Detailed personalized feedback",
      "Certificate of completion",
    ],
    image: "/placeholder.svg?height=300&width=400&text=TCF+Simulation+IA",
    color: "#007BFF",
  },
  {
    id: "tef-complete",
    type: "TEF",
    level: "B2",
    levelRange: "B1-C2",
    title: "Simulation TEF Avancée",
    titleEn: "Advanced TEF Simulation",
    description: "Préparation intensive au TEF avec IA de pointe",
    descriptionEn: "Intensive TEF preparation with cutting-edge AI",
    duration: 210,
    sections: 4,
    questions: 60,
    difficulty: 5,
    aiPowered: true,
    requiredTier: "premium", // TEF B2+ requires Premium
    price: "Premium",
    priceEn: "Premium",
    features: [
      "Compréhension orale (40 min)",
      "Compréhension écrite (60 min)",
      "Expression écrite (60 min)",
      "Expression orale (35 min)",
      "Évaluation IA en temps réel",
      "Rapport de performance détaillé",
    ],
    featuresEn: [
      "Listening comprehension (40 min)",
      "Reading comprehension (60 min)",
      "Written expression (60 min)",
      "Oral expression (35 min)",
      "Real-time AI evaluation",
      "Detailed performance report",
    ],
    image: "/placeholder.svg?height=300&width=400&text=TEF+Simulation+IA",
    color: "#2ECC71",
  },
  {
    id: "tcf-express",
    type: "TCF",
    level: "A2",
    levelRange: "A1-B2",
    title: "TCF Express - IA Rapide",
    titleEn: "TCF Express - Quick AI",
    description: "Version accélérée avec analyse IA instantanée",
    descriptionEn: "Accelerated version with instant AI analysis",
    duration: 45,
    sections: 3,
    questions: 30,
    difficulty: 3,
    aiPowered: true,
    requiredTier: "free", // A1-A2 levels are free
    price: "Gratuit",
    priceEn: "Free",
    features: [
      "Test adaptatif intelligent",
      "Questions personnalisées par IA",
      "Résultats instantanés",
      "Recommandations d'apprentissage",
      "Suivi de progression",
      "Interface moderne et intuitive",
    ],
    featuresEn: [
      "Intelligent adaptive test",
      "AI-personalized questions",
      "Instant results",
      "Learning recommendations",
      "Progress tracking",
      "Modern and intuitive interface",
    ],
    image: "/placeholder.svg?height=300&width=400&text=TCF+Express+IA",
    color: "#F39C12",
  },
  {
    id: "tef-oral",
    type: "TEF",
    level: "C1",
    levelRange: "B2-C2",
    title: "TEF Expression Orale - IA Conversationnelle",
    titleEn: "TEF Oral Expression - Conversational AI",
    description: "Simulation d'entretien oral avec IA conversationnelle avancée",
    descriptionEn: "Oral interview simulation with advanced conversational AI",
    duration: 35,
    sections: 2,
    questions: 6,
    difficulty: 5,
    aiPowered: true,
    requiredTier: "pro", // C1+ requires Pro+
    price: "Pro+",
    priceEn: "Pro+",
    features: [
      "Conversation avec IA GPT-5",
      "Reconnaissance vocale avancée",
      "Évaluation de la prononciation",
      "Feedback sur la fluidité",
      "Simulation d'entretien réel",
      "Enregistrement et analyse",
    ],
    featuresEn: [
      "Conversation with AI GPT-5",
      "Advanced voice recognition",
      "Pronunciation evaluation",
      "Fluency feedback",
      "Real interview simulation",
      "Recording and analysis",
    ],
    image: "/placeholder.svg?height=300&width=400&text=TEF+Oral+IA",
    color: "#8E44AD",
  },
]

const mockStats = {
  totalSimulations: 15420,
  averageScore: 78,
  successRate: 85,
  aiAccuracy: 96,
}

export default function TCFTEFSimulationPage() {
  const { lang } = useLang()
  const { userTier, canAccess, canAccessTCFTEF } = useSubscriptionAccess()
  const [selectedSimulation, setSelectedSimulation] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterLevel, setFilterLevel] = useState("all")
  const [filterSubscription, setFilterSubscription] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const filteredSimulations = simulationTypes.filter((simulation) => {
    const matchesSearch =
      searchQuery === "" ||
      (lang === "fr" ? simulation.title : simulation.titleEn).toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lang === "fr" ? simulation.description : simulation.descriptionEn)
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

    const matchesLevel = filterLevel === "all" || simulation.levelRange.includes(filterLevel)

    const matchesSubscription =
      filterSubscription === "all" ||
      (filterSubscription === "free" && (simulation.price === "Gratuit" || simulation.price === "Free")) ||
      (filterSubscription === "premium" && simulation.price !== "Gratuit" && simulation.price !== "Free")

    const matchesType = filterType === "all" || simulation.type === filterType

    return matchesSearch && matchesLevel && matchesSubscription && matchesType
  })

  const getTierBadgeStyle = (tier: string) => {
    switch (tier) {
      case "free":
        return "bg-green-500 text-white"
      case "essential":
        return "bg-blue-500 text-white"
      case "premium":
        return "bg-orange-500 text-white"
      case "pro":
        return "bg-purple-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "free":
        return Shield
      case "essential":
        return Shield
      case "premium":
        return Crown
      case "pro":
        return Sparkles
      default:
        return Shield
    }
  }

  return (
    <PageShell>
      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#007BFF]/10 to-[#2ECC71]/10 rounded-full px-4 py-2 mb-6">
            <Brain className="h-5 w-5 text-[#007BFF]" />
            <span className="text-sm font-medium text-[#007BFF]">
              {t("Propulsé par IA GPT-5", "Powered by AI GPT-5")}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold font-[var(--font-poppins)] mb-4 bg-gradient-to-r from-[#007BFF] to-[#2ECC71] bg-clip-text text-transparent">
            {t(
              "Simulations TCF/TEF avec Intelligence Artificielle",
              "TCF/TEF Simulations with Artificial Intelligence",
            )}
          </h1>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            {t(
              "Préparez-vous aux examens officiels avec nos simulations alimentées par l'IA la plus avancée. Feedback personnalisé, correction instantanée et analyse détaillée de vos performances.",
              "Prepare for official exams with our simulations powered by the most advanced AI. Personalized feedback, instant correction and detailed analysis of your performance.",
            )}
          </p>

          <div className="mb-8 p-4 bg-gradient-to-r from-orange-500/10 to-purple-500/10 rounded-xl border border-orange-500/20">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Crown className="h-5 w-5 text-orange-500" />
              <span className="font-semibold text-orange-500">
                {t("Accès par niveau d'abonnement", "Access by subscription level")}
              </span>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>• A1-A2: {t("Gratuit", "Free")} | B1: Essential | B2-C2: Premium/Pro+</div>
              <div>
                {t("Votre abonnement actuel", "Your current subscription")}:
                <Badge className={`ml-2 ${getTierBadgeStyle(userTier)}`}>
                  {userTier === "free" ? t("Gratuit", "Free") : userTier}
                </Badge>
              </div>
            </div>
          </div>

          {/* AI Features Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-[#007BFF]/5 to-[#007BFF]/10 rounded-xl p-4 border border-[#007BFF]/20">
              <Brain className="h-8 w-8 text-[#007BFF] mx-auto mb-2" />
              <div className="text-sm font-medium">{t("IA GPT-5", "AI GPT-5")}</div>
              <div className="text-xs text-muted-foreground">
                {t("Technologie de pointe", "Cutting-edge technology")}
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#2ECC71]/5 to-[#2ECC71]/10 rounded-xl p-4 border border-[#2ECC71]/20">
              <Zap className="h-8 w-8 text-[#2ECC71] mx-auto mb-2" />
              <div className="text-sm font-medium">{t("Instantané", "Instant")}</div>
              <div className="text-xs text-muted-foreground">{t("Résultats immédiats", "Immediate results")}</div>
            </div>
            <div className="bg-gradient-to-br from-[#F39C12]/5 to-[#F39C12]/10 rounded-xl p-4 border border-[#F39C12]/20">
              <Target className="h-8 w-8 text-[#F39C12] mx-auto mb-2" />
              <div className="text-sm font-medium">{t("Personnalisé", "Personalized")}</div>
              <div className="text-xs text-muted-foreground">{t("Adapté à votre niveau", "Adapted to your level")}</div>
            </div>
            <div className="bg-gradient-to-br from-[#8E44AD]/5 to-[#8E44AD]/10 rounded-xl p-4 border border-[#8E44AD]/20">
              <Award className="h-8 w-8 text-[#8E44AD] mx-auto mb-2" />
              <div className="text-sm font-medium">{t("Certifié", "Certified")}</div>
              <div className="text-xs text-muted-foreground">
                {t("Reconnaissance officielle", "Official recognition")}
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-[#007BFF]/5 via-[#2ECC71]/5 to-[#F39C12]/5 rounded-2xl p-8 border border-border">
            <h2 className="text-xl font-semibold font-[var(--font-poppins)] text-center mb-6">
              {t("Performances de notre IA", "Our AI Performance")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#007BFF] mb-2">
                  {mockStats.totalSimulations.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t("Simulations complétées", "Simulations completed")}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2ECC71] mb-2">{mockStats.averageScore}%</div>
                <div className="text-sm text-muted-foreground">{t("Score moyen", "Average score")}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#F39C12] mb-2">{mockStats.successRate}%</div>
                <div className="text-sm text-muted-foreground">{t("Taux de réussite", "Success rate")}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#8E44AD] mb-2">{mockStats.aiAccuracy}%</div>
                <div className="text-sm text-muted-foreground">{t("Précision de l'IA", "AI accuracy")}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-5 w-5 text-[#007BFF]" />
              <h2 className="text-lg font-semibold text-foreground">
                {t("Rechercher et filtrer", "Search and filter")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={t("Rechercher une simulation...", "Search simulation...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent"
                />
              </div>

              <Select value={filterLevel} onValueChange={setFilterLevel}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder={t("Niveau", "Level")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("Tous les niveaux", "All levels")}</SelectItem>
                  <SelectItem value="A1">A1</SelectItem>
                  <SelectItem value="A2">A2</SelectItem>
                  <SelectItem value="B1">B1</SelectItem>
                  <SelectItem value="B2">B2</SelectItem>
                  <SelectItem value="C1">C1</SelectItem>
                  <SelectItem value="C2">C2</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterSubscription} onValueChange={setFilterSubscription}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder={t("Abonnement", "Subscription")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("Tous les abonnements", "All subscriptions")}</SelectItem>
                  <SelectItem value="free">{t("Gratuit", "Free")}</SelectItem>
                  <SelectItem value="premium">{t("Premium", "Premium")}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder={t("Type", "Type")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("Tous les types", "All types")}</SelectItem>
                  <SelectItem value="TCF">TCF</SelectItem>
                  <SelectItem value="TEF">TEF</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Counter */}
            <div className="mt-4 text-sm text-foreground">
              {t(
                `${filteredSimulations.length} simulation(s) trouvée(s)`,
                `${filteredSimulations.length} simulation(s) found`,
              )}
            </div>
          </div>
        </section>

        {/* Simulation Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold font-[var(--font-poppins)] mb-6 text-foreground">
            {t("Choisissez votre simulation", "Choose your simulation")}
          </h2>

          {filteredSimulations.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <Search className="h-16 w-16 mx-auto mb-4" />
              </div>
              <h3 className="text-lg font-medium text-muted-foreground mb-2">
                {t("Aucune simulation trouvée", "No simulations found")}
              </h3>
              <p className="text-muted-foreground">
                {t("Essayez de modifier vos critères de recherche", "Try modifying your search criteria")}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredSimulations.map((simulation) => {
                const hasAccess = canAccess(simulation.requiredTier as any)
                const isTCFTEFRestricted =
                  ["B2", "C1", "C2"].includes(simulation.level) && !canAccessTCFTEF(simulation.level)
                const TierIcon = getTierIcon(simulation.requiredTier)

                return (
                  <div key={simulation.id}>
                    <SubscriptionAccess
                      requiredTier={simulation.requiredTier as any}
                      userTier={userTier}
                      contentType="test"
                      showUpgrade={!hasAccess}
                    >
                      <Card
                        className={`group hover:shadow-xl transition-all duration-300 border-2 hover:border-opacity-50 overflow-hidden ${
                          !hasAccess ? "opacity-60" : ""
                        }`}
                        style={{
                          borderColor: selectedSimulation === simulation.id ? simulation.color : "transparent",
                        }}
                      >
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={`https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop&crop=center`}
                            alt={lang === "fr" ? simulation.title : simulation.titleEn}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                          <div className="absolute top-4 left-4 flex items-center gap-2">
                            <Badge
                              className="text-white border-0 font-semibold"
                              style={{ backgroundColor: simulation.color }}
                            >
                              {simulation.type} {simulation.level}
                            </Badge>
                            <Badge className="bg-black/50 text-white border-0 gap-1">
                              <Brain className="h-3 w-3" />
                              IA
                            </Badge>
                            {!hasAccess && (
                              <Badge className="bg-red-500/80 text-white border-0 gap-1">
                                <Lock className="h-3 w-3" />
                                {t("Verrouillé", "Locked")}
                              </Badge>
                            )}
                          </div>

                          <div className="absolute top-4 right-4">
                            <Badge className={getTierBadgeStyle(simulation.requiredTier)}>
                              <TierIcon className="h-3 w-3 mr-1" />
                              {lang === "fr" ? simulation.price : simulation.priceEn}
                            </Badge>
                          </div>

                          <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-white font-bold text-lg mb-1">
                              {lang === "fr" ? simulation.title : simulation.titleEn}
                            </h3>
                            <p className="text-white/90 text-sm">
                              {lang === "fr" ? simulation.description : simulation.descriptionEn}
                            </p>
                          </div>
                        </div>

                        <CardContent className="p-6">
                          <div className="flex items-center gap-6 mb-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {simulation.duration} min
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="h-4 w-4" />
                              {simulation.questions} {t("questions", "questions")}
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="h-4 w-4" />
                              {simulation.sections} {t("sections", "sections")}
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-1">
                              <span className="text-sm text-muted-foreground">{t("Difficulté:", "Difficulty:")}</span>
                              {Array.from({ length: simulation.difficulty }).map((_, i) => (
                                <div key={i} className="w-2 h-2 rounded-full bg-[#007BFF]" />
                              ))}
                              {Array.from({ length: 5 - simulation.difficulty }).map((_, i) => (
                                <div key={i} className="w-2 h-2 rounded-full bg-muted" />
                              ))}
                            </div>
                            <div className="flex items-center gap-1 text-[#2ECC71]">
                              <CheckCircle className="h-4 w-4" />
                              <span className="text-sm font-medium">{t("IA Certifiée", "AI Certified")}</span>
                            </div>
                          </div>

                          <div className="space-y-2 mb-6">
                            <h4 className="font-semibold text-sm">
                              {t("Fonctionnalités incluses:", "Included features:")}
                            </h4>
                            <div className="grid grid-cols-1 gap-1">
                              {(lang === "fr" ? simulation.features : simulation.featuresEn)
                                .slice(0, 3)
                                .map((feature, index) => (
                                  <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <CheckCircle className="h-3 w-3 text-[#2ECC71] flex-shrink-0" />
                                    <span>{feature}</span>
                                  </div>
                                ))}
                              {(lang === "fr" ? simulation.features : simulation.featuresEn).length > 3 && (
                                <div className="text-xs text-muted-foreground">
                                  +{(lang === "fr" ? simulation.features : simulation.featuresEn).length - 3}{" "}
                                  {t("autres fonctionnalités", "more features")}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              className="flex-1 gap-2"
                              style={{ backgroundColor: hasAccess ? simulation.color : "#6B7280" }}
                              onClick={() => hasAccess && setSelectedSimulation(simulation.id)}
                              disabled={!hasAccess}
                            >
                              {hasAccess ? (
                                <>
                                  <Play className="h-4 w-4" />
                                  {t("Commencer", "Start")}
                                </>
                              ) : (
                                <>
                                  <Lock className="h-4 w-4" />
                                  {t("Passer à", "Upgrade to")} {simulation.price}
                                </>
                              )}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setSelectedSimulation(selectedSimulation === simulation.id ? null : simulation.id)
                              }
                            >
                              {t("Détails", "Details")}
                            </Button>
                          </div>

                          {selectedSimulation === simulation.id && (
                            <div className="mt-4 pt-4 border-t border-border">
                              <h4 className="font-semibold text-sm mb-3">
                                {t("Toutes les fonctionnalités:", "All features:")}
                              </h4>
                              <div className="grid grid-cols-1 gap-2">
                                {(lang === "fr" ? simulation.features : simulation.featuresEn).map((feature, index) => (
                                  <div key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
                                    <CheckCircle className="h-3 w-3 text-[#2ECC71] flex-shrink-0 mt-0.5" />
                                    <span>{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </SubscriptionAccess>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* AI Technology Showcase */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-[#007BFF]/5 via-[#2ECC71]/5 to-[#8E44AD]/5 rounded-2xl p-8 border border-border">
            <div className="text-center mb-8">
              <Brain className="h-16 w-16 text-[#007BFF] mx-auto mb-4" />
              <h2 className="text-2xl font-bold font-[var(--font-poppins)] mb-4">
                {t("Technologie IA de Pointe", "Cutting-Edge AI Technology")}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "Notre intelligence artificielle GPT-5 analyse vos réponses en temps réel et fournit un feedback personnalisé pour maximiser vos chances de réussite.",
                  "Our GPT-5 artificial intelligence analyzes your responses in real-time and provides personalized feedback to maximize your chances of success.",
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-card rounded-xl p-6 shadow-sm">
                  <MessageSquare className="h-12 w-12 text-[#007BFF] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{t("Analyse Linguistique", "Linguistic Analysis")}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "Évaluation précise de votre grammaire, vocabulaire et structure",
                      "Precise evaluation of your grammar, vocabulary and structure",
                    )}
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-card rounded-xl p-6 shadow-sm">
                  <TrendingUp className="h-12 w-12 text-[#2ECC71] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{t("Suivi Adaptatif", "Adaptive Tracking")}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "Questions qui s'adaptent à votre niveau en temps réel",
                      "Questions that adapt to your level in real-time",
                    )}
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-card rounded-xl p-6 shadow-sm">
                  <Award className="h-12 w-12 text-[#F39C12] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{t("Certification IA", "AI Certification")}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "Certificats reconnus basés sur l'évaluation IA",
                      "Recognized certificates based on AI evaluation",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-[#007BFF] to-[#2ECC71] rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold font-[var(--font-poppins)] mb-4">
              {t("Prêt à révolutionner votre préparation ?", "Ready to revolutionize your preparation?")}
            </h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              {t(
                "Rejoignez des milliers d'étudiants qui ont déjà amélioré leurs scores grâce à notre IA. Commencez votre simulation gratuite dès maintenant.",
                "Join thousands of students who have already improved their scores thanks to our AI. Start your free simulation now.",
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#007BFF] hover:bg-white/90 gap-2">
                <Play className="h-5 w-5" />
                {t("Commencer gratuitement", "Start for free")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 gap-2 bg-transparent"
              >
                <Brain className="h-5 w-5" />
                {t("Découvrir l'IA", "Discover AI")}
              </Button>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
