"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Clock, 
  Target, 
  Star, 
  Users, 
  CheckCircle, 
  PlayCircle,
  Timer,
  BookOpen,
  Headphones,
  PenTool,
  MessageCircle,
  GraduationCap,
  Award,
  TrendingUp,
  Lock,
  Zap,
  Globe,
  Shield
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import Link from "next/link"
import Image from "next/image"

const testLevels = [
  {
    id: "starter",
    name: { fr: "Test Découverte", en: "Discovery Test" },
    level: "A1-A2",
    duration: 15,
    sections: 3,
    questions: 30,
    price: "free",
    color: "#2ECC71",
    description: { 
      fr: "Évaluez vos bases en français avec ce test rapide et gratuit",
      en: "Assess your French basics with this quick and free test"
    },
    features: [
      { fr: "Test adaptatif", en: "Adaptive test" },
      { fr: "Résultats immédiats", en: "Immediate results" },
      { fr: "Conseils personnalisés", en: "Personalized advice" }
    ],
    popularity: 95
  },
  {
    id: "intermediate",
    name: { fr: "Test Complet", en: "Complete Test" },
    level: "A1-B2",
    duration: 45,
    sections: 5,
    questions: 80,
    price: "essential",
    color: "#007BFF",
    description: { 
      fr: "Évaluation complète de vos compétences linguistiques",
      en: "Complete assessment of your language skills"
    },
    features: [
      { fr: "Toutes les compétences", en: "All skills covered" },
      { fr: "Rapport détaillé", en: "Detailed report" },
      { fr: "Recommandations IA", en: "AI recommendations" },
      { fr: "Certificat officiel", en: "Official certificate" }
    ],
    popularity: 88
  },
  {
    id: "advanced",
    name: { fr: "Simulation TCF/TEF", en: "TCF/TEF Simulation" },
    level: "A1-C2",
    duration: 90,
    sections: 6,
    questions: 120,
    price: "premium",
    color: "#8E44AD",
    description: { 
      fr: "Simulation complète aux conditions réelles d'examen TCF/TEF",
      en: "Complete simulation under real TCF/TEF exam conditions"
    },
    features: [
      { fr: "Conditions d'examen réelles", en: "Real exam conditions" },
      { fr: "Toutes les épreuves", en: "All test sections" },
      { fr: "Feedback détaillé", en: "Detailed feedback" },
      { fr: "Score CECRL officiel", en: "Official CEFR score" },
      { fr: "Correction expression", en: "Writing correction" }
    ],
    popularity: 92
  },
  {
    id: "expert",
    name: { fr: "Test Expert Pro+", en: "Expert Pro+ Test" },
    level: "A1-C2",
    duration: 120,
    sections: 8,
    questions: 150,
    price: "pro",
    color: "#E74C3C",
    description: { 
      fr: "L'expérience ultime avec IA avancée, coaching personnalisé et certification officielle",
      en: "The ultimate experience with advanced AI, personalized coaching and official certification"
    },
    features: [
      { fr: "IA avancée et coaching", en: "Advanced AI and coaching" },
      { fr: "Simulation ultra-réaliste", en: "Ultra-realistic simulation" },
      { fr: "Analyse comportementale", en: "Behavioral analysis" },
      { fr: "Certificat officiel TCF/TEF", en: "Official TCF/TEF certificate" },
      { fr: "Correction par experts", en: "Expert correction" },
      { fr: "Plan d'apprentissage IA", en: "AI learning plan" },
      { fr: "Support prioritaire", en: "Priority support" }
    ],
    popularity: 96
  },
  {
    id: "immigration",
    name: { fr: "Simulations Immigration Pro+", en: "Immigration Simulations Pro+" },
    level: "A1-C2",
    duration: 180,
    sections: 10,
    questions: 200,
    price: "pro",
    color: "#FF6B35",
    description: { 
      fr: "Simulations ultra-réalistes d'immigration avec calculs CRS, éligibilité et plans personnalisés",
      en: "Ultra-realistic immigration simulations with CRS calculations, eligibility and personalized plans"
    },
    features: [
      { fr: "Simulations par pays", en: "Country-specific simulations" },
      { fr: "Calculateur CRS Canada", en: "Canada CRS calculator" },
      { fr: "Éligibilité immigration", en: "Immigration eligibility" },
      { fr: "Plans d'étude ciblés", en: "Targeted study plans" },
      { fr: "Recommandations IA", en: "AI recommendations" },
      { fr: "Suivi progression", en: "Progress tracking" },
      { fr: "Support expert prioritaire", en: "Priority expert support" }
    ],
    popularity: 98
  }
]

const testimonials = [
  {
    name: "Marie L.",
    level: "B2",
    avatar: "/placeholder-user.jpg",
    text: {
      fr: "Le test m'a parfaitement orientée vers mon niveau réel. Très précis !",
      en: "The test perfectly guided me to my real level. Very accurate!"
    },
    rating: 5
  },
  {
    name: "Ahmed K.",
    level: "A2",
    avatar: "/placeholder-user.jpg", 
    text: {
      fr: "Interface moderne et test bien conçu. Je recommande !",
      en: "Modern interface and well-designed test. I recommend!"
    },
    rating: 5
  },
  {
    name: "Lisa M.",
    level: "C1",
    avatar: "/placeholder-user.jpg",
    text: {
      fr: "La simulation TCF était identique au vrai examen. Parfait !",
      en: "The TCF simulation was identical to the real exam. Perfect!"
    },
    rating: 5
  }
]

export default function TestNiveauPage() {
  const { lang } = useLang()
  const [selectedTest, setSelectedTest] = useState<string | null>(null)
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950/30 dark:via-background dark:to-purple-950/30 py-20">
        <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
        {/* Subtle immigration-themed background image */}
        <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]" style={{backgroundImage: "url('/images/tests/hero3.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2ECC71]/10 text-[#2ECC71] rounded-full text-sm font-medium mb-6">
            <Target className="h-4 w-4" />
            {t("Test de niveau gratuit", "Free level test")}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-poppins)] mb-6 bg-gradient-to-r from-[#007BFF] to-[#8E44AD] bg-clip-text text-transparent">
            {t("Découvrez votre niveau de français", "Discover your French level")}
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {t(
              "Évaluez précisément vos compétences avec nos tests adaptatifs basés sur l'IA et obtenez un plan d'apprentissage personnalisé",
              "Accurately assess your skills with our AI-based adaptive tests and get a personalized learning plan"
            )}
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#2ECC71]">50K+</div>
              <div className="text-sm text-muted-foreground">{t("Tests passés", "Tests taken")}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#007BFF]">98%</div>
              <div className="text-sm text-muted-foreground">{t("Précision", "Accuracy")}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#8E44AD]">15min</div>
              <div className="text-sm text-muted-foreground">{t("Test rapide", "Quick test")}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#F39C12]">A1-C2</div>
              <div className="text-sm text-muted-foreground">{t("Niveaux", "Levels")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Test Options */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-[var(--font-poppins)] mb-4">
              {t("Choisissez votre test", "Choose your test")}
            </h2>
            <p className="text-muted-foreground">
                          {t("Quatre formats adaptés à vos besoins et votre niveau", "Four formats adapted to your needs and level")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {testLevels.map((test) => (
              <Card
                key={test.id}
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer aspect-square flex flex-col ${
                  selectedTest === test.id ? 'ring-2 ring-offset-2' : ''
                }`}
                style={{
                  '--tw-ring-color': selectedTest === test.id ? test.color : 'transparent'
                } as React.CSSProperties}
                onClick={() => setSelectedTest(test.id)}
              >
                {test.price === "free" && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-[#2ECC71] text-black font-medium">
                      {t("GRATUIT", "FREE")}
                    </Badge>
                  </div>
                )}
                
                {test.price !== "free" && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="outline" className="bg-background/95">
                      {test.price === "essential" ? "Essential" : 
                       test.price === "premium" ? "Premium" : 
                       test.price === "pro" ? "Pro+" : "Premium"}
                    </Badge>
                  </div>
                )}

                <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: test.color }} />
                
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-muted-foreground">{test.popularity}%</span>
                    </div>
                  </div>
                  
                  <div
                    className="p-2 rounded-lg bg-opacity-10 w-full mb-2 flex items-center justify-center"
                    style={{ backgroundColor: `${test.color}20`, aspectRatio: '1/1' }}
                  >
                    <Target className="h-5 w-5" style={{ color: test.color }} />
                  </div>
                  
                  <CardTitle className="text-sm mb-1 line-clamp-2">
                    {lang === "fr" ? test.name.fr : test.name.en}
                  </CardTitle>
                </CardHeader>

                <CardContent className="pt-0 flex-1 flex flex-col">
                  {/* Test Info - Compact */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Timer className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs">{test.duration} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs">{test.sections} {t("sections", "sections")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs">{test.questions} {t("questions", "questions")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs">{test.level}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-tight mb-3 line-clamp-2 flex-shrink-0">
                    {lang === "fr" ? test.description.fr : test.description.en}
                  </p>

                  {/* Features - Compact */}
                  <div className="space-y-1 mb-4 flex-1">
                    {test.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-[#2ECC71] flex-shrink-0" />
                        <span className="text-xs line-clamp-1">
                          {lang === "fr" ? feature.fr : feature.en}
                        </span>
                      </div>
                    ))}
                    {test.features.length > 3 && (
                      <div className="text-xs text-muted-foreground">
                        +{test.features.length - 3} {t("autres", "more")}
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <Button 
                    size="sm"
                    className="w-full gap-2 transition-all hover:scale-105 mt-auto"
                    style={{ backgroundColor: test.color }}
                    onClick={() => {
                      if (test.price === "free") {
                        window.location.href = "/test-decouverte"
                      } else if (test.id === "immigration") {
                        window.location.href = "/immigration-simulations"
                      } else {
                        window.location.href = "/test-selection"
                      }
                    }}
                  >
                    {test.price === "free" ? (
                      <>
                        <PlayCircle className="h-3 w-3" />
                        {t("Commencer", "Start")}
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" />
                        {t("Voir", "View")}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Dynamic Explanation Section */}
          {selectedTest && (
            <div className="mt-16 animate-fade-in">
              <div className="bg-gradient-to-br from-background via-muted/20 to-background rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg">
                {(() => {
                  const test = testLevels.find(t => t.id === selectedTest)
                  if (!test) return null
                  
                  return (
                    <div className="max-w-4xl mx-auto">
                      {/* Header with animated title */}
                      <div className="text-center mb-8">
                        <div 
                          className="inline-block p-4 rounded-2xl mb-4 animate-pulse-subtle"
                          style={{ backgroundColor: `${test.color}15` }}
                        >
                          <Target className="h-12 w-12" style={{ color: test.color }} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2 animate-slide-up">
                          {lang === "fr" ? test.name.fr : test.name.en}
                        </h3>
                        <div className="h-1 w-24 mx-auto rounded-full animate-expand" style={{ backgroundColor: test.color }} />
                      </div>

                      {/* Detailed explanation based on test type */}
                      <div className="grid md:grid-cols-2 gap-8 animate-slide-up-delayed">
                        <div>
                          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <BookOpen className="h-5 w-5" style={{ color: test.color }} />
                            {t("Comment ça fonctionne", "How it works")}
                          </h4>
                          <div className="space-y-3">
                            {test.id === "starter" && (
                              <>
                                <p className="text-muted-foreground leading-relaxed">
                                  {t(
                                    "Ce test découverte utilise un algorithme adaptatif qui ajuste la difficulté des questions selon vos réponses. Parfait pour débuter votre apprentissage du français.",
                                    "This discovery test uses an adaptive algorithm that adjusts question difficulty based on your answers. Perfect for starting your French learning journey."
                                  )}
                                </p>
                                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border-l-4 border-green-500">
                                  <p className="text-sm text-green-700 dark:text-green-300">
                                    {t("✓ Idéal pour les débutants et faux débutants", "✓ Ideal for beginners and false beginners")}
                                  </p>
                                </div>
                              </>
                            )}
                            {test.id === "intermediate" && (
                              <>
                                <p className="text-muted-foreground leading-relaxed">
                                  {t(
                                    "Évaluation complète de toutes vos compétences linguistiques avec un rapport détaillé et des recommandations personnalisées par notre IA.",
                                    "Complete assessment of all your language skills with detailed report and personalized recommendations by our AI."
                                  )}
                                </p>
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border-l-4 border-blue-500">
                                  <p className="text-sm text-blue-700 dark:text-blue-300">
                                    {t("✓ Couvre toutes les compétences CECRL", "✓ Covers all CEFR skills")}
                                  </p>
                                </div>
                              </>
                            )}
                            {test.id === "advanced" && (
                              <>
                                <p className="text-muted-foreground leading-relaxed">
                                  {t(
                                    "Simulation complète aux conditions réelles d'examen TCF/TEF avec chronométrage, interface officielle et correction détaillée de l'expression écrite.",
                                    "Complete simulation under real TCF/TEF exam conditions with timing, official interface and detailed written expression correction."
                                  )}
                                </p>
                                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg border-l-4 border-purple-500">
                                  <p className="text-sm text-purple-700 dark:text-purple-300">
                                    {t("✓ Reproduction fidèle des examens officiels", "✓ Faithful reproduction of official exams")}
                                  </p>
                                </div>
                              </>
                            )}
                            {test.id === "expert" && (
                              <>
                                <p className="text-muted-foreground leading-relaxed">
                                  {t(
                                    "L'expérience la plus avancée avec IA de dernière génération, coaching personnalisé en temps réel et analyse comportementale pour optimiser vos performances.",
                                    "The most advanced experience with latest generation AI, real-time personalized coaching and behavioral analysis to optimize your performance."
                                  )}
                                </p>
                                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border-l-4 border-red-500">
                                  <p className="text-sm text-red-700 dark:text-red-300">
                                    {t("✓ Technologie IA la plus avancée", "✓ Most advanced AI technology")}
                                  </p>
                                </div>
                              </>
                            )}
                            {test.id === "immigration" && (
                              <>
                                <p className="text-muted-foreground leading-relaxed">
                                  {t(
                                    "Simulations ultra-réalistes spécialement conçues pour l'immigration avec calculs CRS automatiques, évaluation d'éligibilité et plans d'étude ciblés par pays.",
                                    "Ultra-realistic simulations specially designed for immigration with automatic CRS calculations, eligibility assessment and targeted study plans by country."
                                  )}
                                </p>
                                <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border-l-4 border-orange-500">
                                  <p className="text-sm text-orange-700 dark:text-orange-300">
                                    {t("✓ Spécialisé immigration Canada/France", "✓ Specialized for Canada/France immigration")}
                                  </p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Zap className="h-5 w-5" style={{ color: test.color }} />
                            {t("Avantages clés", "Key benefits")}
                          </h4>
                          <div className="space-y-3">
                            {test.features.map((feature, index) => (
                              <div 
                                key={index} 
                                className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-slide-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                              >
                                <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: test.color }} />
                                <span className="text-sm">
                                  {lang === "fr" ? feature.fr : feature.en}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Progress indicator */}
                          <div className="mt-6 p-4 bg-gradient-to-r from-muted/50 to-muted/30 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">{t("Popularité", "Popularity")}</span>
                              <span className="text-sm font-bold" style={{ color: test.color }}>{test.popularity}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div 
                                className="h-2 rounded-full transition-all duration-1000 animate-expand-width"
                                style={{ 
                                  backgroundColor: test.color,
                                  width: `${test.popularity}%`
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action section */}
                      <div className="text-center mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <Button 
                          size="lg"
                          className="gap-2 animate-bounce-subtle hover:scale-105 transition-transform"
                          style={{ backgroundColor: test.color }}
                          onClick={() => {
                            if (test.price === "free") {
                              window.location.href = "/test-decouverte"
                            } else if (test.id === "immigration") {
                              window.location.href = "/immigration-simulations"
                            } else {
                              window.location.href = "/test-selection"
                            }
                          }}
                        >
                          {test.price === "free" ? (
                            <>
                              <PlayCircle className="h-5 w-5" />
                              {t("Commencer maintenant", "Start now")}
                            </>
                          ) : test.id === "immigration" ? (
                            <>
                              <Globe className="h-5 w-5" />
                              {t("Accéder aux simulations", "Access simulations")}
                            </>
                          ) : (
                            <>
                              <Shield className="h-5 w-5" />
                              {t("Voir les options", "View options")}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )
                })()}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-[var(--font-poppins)] mb-4">
              {t("Comment ça marche ?", "How does it work?")}
            </h2>
            <p className="text-muted-foreground">
              {t("Un processus simple et efficace en 4 étapes", "A simple and efficient 4-step process")}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                icon: PlayCircle,
                title: { fr: "Démarrer", en: "Start" },
                description: { fr: "Choisissez votre test et commencez", en: "Choose your test and begin" }
              },
              {
                step: 2,
                icon: Timer,
                title: { fr: "Répondre", en: "Answer" },
                description: { fr: "Répondez aux questions adaptatives", en: "Answer adaptive questions" }
              },
              {
                step: 3,
                icon: TrendingUp,
                title: { fr: "Analyser", en: "Analyze" },
                description: { fr: "L'IA analyse vos réponses", en: "AI analyzes your answers" }
              },
              {
                step: 4,
                icon: Award,
                title: { fr: "Résultats", en: "Results" },
                description: { fr: "Obtenez votre niveau et plan", en: "Get your level and plan" }
              }
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.step} className="text-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#007BFF] to-[#8E44AD] rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#2ECC71] text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">
                    {lang === "fr" ? item.title.fr : item.title.en}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {lang === "fr" ? item.description.fr : item.description.en}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-[var(--font-poppins)] mb-4">
              {t("Ce que disent nos apprenants", "What our learners say")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {t("Niveau", "Level")} {testimonial.level}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    "{lang === "fr" ? testimonial.text.fr : testimonial.text.en}"
                  </p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#007BFF] to-[#8E44AD]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            {t("Prêt à découvrir votre niveau ?", "Ready to discover your level?")}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {t("Rejoignez plus de 50 000 apprenants qui ont testé leur niveau", "Join over 50,000 learners who have tested their level")}
          </p>
          <Link href="/tcf-simulation?type=starter">
            <Button size="lg" className="bg-white text-[#007BFF] hover:bg-gray-100 gap-2">
              <Zap className="h-5 w-5" />
              {t("Commencer le test gratuit", "Start free test")}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
