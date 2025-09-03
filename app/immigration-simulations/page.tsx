"use client"

import React, { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Flag, Globe, Calculator, Brain, TrendingUp, Award, Star, Crown, Zap, MessageCircle, 
  Download, Share2, Mic, Video, AlertTriangle, Shield, User, Languages, MapPin, 
  GraduationCap, FileText, BarChart3, Timer, Eye, Lock, Unlock, CheckCircle2, 
  XCircle, AlertCircle, Play, ArrowRight, Target, BookOpen, CheckCircle, 
  Clock, UserCheck, Building2, Scale, Gavel, Plane, Search
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import { useRouter } from "next/navigation"

// Mock data for immigration countries
const immigrationCountries = [
  {
    id: "france",
    name: { fr: "France", en: "France" },
    flag: "🇫🇷",
    accent: "french",
    description: { fr: "Immigration française avec accent français", en: "French immigration with French accent" },
    programs: ["Visa Long Séjour", "Naturalisation", "Regroupement Familial"]
  },
  {
    id: "canada",
    name: { fr: "Canada", en: "Canada" },
    flag: "🇨🇦",
    accent: "quebecois",
    description: { fr: "Immigration canadienne avec accent québécois", en: "Canadian immigration with Québécois accent" },
    programs: ["Entrée Express", "Programme des Candidats des Provinces", "Regroupement Familial"]
  }
]

// Mock data for simulation types
const availableSimulations = [
  {
    id: "language-test",
    name: { fr: "Test de Langue TCF/TEF", en: "TCF/TEF Language Test" },
    description: { fr: "Simulation des examens officiels de langue française", en: "Simulation of official French language exams" },
    icon: Languages,
    difficulty: "A1-C2",
    duration: "45-90 min",
    type: "language-test",
    features: [
      "Questions officielles TCF/TEF",
      "Évaluation CEFR automatique",
      "Feedback détaillé par compétence",
      "Simulation conditions réelles"
    ]
  },
  {
    id: "ai-interview",
    name: { fr: "Entretien IA Immigration", en: "AI Immigration Interview" },
    description: { fr: "Conversation avec un agent IA simulant un officier d'immigration", en: "Conversation with AI agent simulating immigration officer" },
    icon: Brain,
    difficulty: "A1-C2",
    duration: "30-60 min",
    type: "ai-interview",
    features: [
      "Agent IA conversationnel",
      "Accent français/québécois",
      "Questions d'immigration réalistes",
      "Évaluation en temps réel"
    ]
  },
  {
    id: "provincial-programs",
    name: { fr: "Programmes Provinciaux", en: "Provincial Programs" },
    description: { fr: "Simulations spécifiques aux programmes provinciaux (Québec, etc.)", en: "Specific simulations for provincial programs (Quebec, etc.)" },
    icon: Building2,
    difficulty: "B1-C1",
    duration: "40-75 min",
    type: "provincial",
    features: [
      "Programmes spécifiques Québec",
      "Questions régionales",
      "Critères provinciaux",
      "Simulation entretien local"
    ]
  },
  {
    id: "eligibility-calculator",
    name: { fr: "Calculateur d'Éligibilité", en: "Eligibility Calculator" },
    description: { fr: "Outils de calcul des points et vérification d'éligibilité", en: "Tools to calculate points and check eligibility" },
    icon: Calculator,
    difficulty: "Tous niveaux",
    duration: "20-45 min",
    type: "calculator",
    features: [
      "Calcul points CRS/immigration",
      "Scénarios multiples",
      "Recommandations personnalisées",
      "Simulation conditions réelles"
    ]
  }
]

export default function ImmigrationSimulationsPage() {
  const { lang } = useLang()
  const router = useRouter()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  // State for filters
  const [selectedCountry, setSelectedCountry] = useState<'france' | 'canada'>('france')
  const [selectedSimulationType, setSelectedSimulationType] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all')

  // Filtered simulations based on country and type
  const filteredSimulations = useMemo(() => {
    return availableSimulations.filter(simulation => {
      const matchesCountry = simulation.type === 'provincial' ? selectedCountry === 'canada' : true
      const matchesType = selectedSimulationType === 'all' || !selectedSimulationType || simulation.type === selectedSimulationType
      const matchesSearch = simulation.name[lang].toLowerCase().includes(searchQuery.toLowerCase())
      const matchesDifficulty = difficultyFilter === 'all' || !difficultyFilter || simulation.difficulty.includes(difficultyFilter)
      
      return matchesCountry && matchesType && matchesSearch && matchesDifficulty
    })
  }, [selectedCountry, selectedSimulationType, searchQuery, difficultyFilter, lang])

  const handleSimulationStart = (simulationId: string) => {
    router.push(`/immigration-simulation/${simulationId}?country=${selectedCountry}`)
  }

  const selectedCountryData = immigrationCountries.find(c => c.id === selectedCountry)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950/30 dark:via-background dark:to-purple-950/30 py-20">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-sm font-medium mb-6">
            <Crown className="h-4 w-4" />
            Exclusif Pro+
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-poppins)] mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("Simulations d'Immigration", "Immigration Simulations")}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {t("Préparez-vous aux entretiens d'immigration avec des simulations ultra-réalistes et un agent IA conversationnel", "Prepare for immigration interviews with ultra-realistic simulations and conversational AI agent")}
          </p>
          
          {/* Key Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">2</div>
              <div className="text-sm text-muted-foreground">{t("Pays", "Countries")}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">4</div>
              <div className="text-sm text-muted-foreground">{t("Types", "Types")}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">98%</div>
              <div className="text-sm text-muted-foreground">{t("Précision", "Accuracy")}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">24h</div>
              <div className="text-sm text-muted-foreground">{t("Support", "Support")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Country Selection */}
      <section className="py-8 border-b border-gray-200 dark:border-gray-700 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
              <Globe className="h-6 w-6 text-blue-600" />
              {t("Sélection du Pays", "Country Selection")}
            </h2>
            <p className="text-muted-foreground">
              {t("Choisissez votre destination d'immigration pour personnaliser l'expérience", "Choose your immigration destination to personalize the experience")}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            {immigrationCountries.map((country) => (
              <Button
                key={country.id}
                onClick={() => setSelectedCountry(country.id as 'france' | 'canada')}
                variant={selectedCountry === country.id ? "default" : "outline"}
                size="lg"
                className={`gap-3 transition-all ${
                  selectedCountry === country.id 
                    ? 'bg-blue-600 hover:bg-blue-700' 
                    : 'hover:bg-muted'
                }`}
              >
                <span className="text-2xl">{country.flag}</span>
                <span className="text-lg">{country.name[lang]}</span>
                {selectedCountry === country.id && (
                  <CheckCircle className="h-5 w-5" />
                )}
              </Button>
            ))}
          </div>

          {/* Country Info */}
          {selectedCountryData && (
            <div className="mt-8 p-6 bg-muted/30 rounded-lg max-w-2xl mx-auto">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Flag className="h-5 w-5 text-blue-600" />
                {selectedCountryData.name[lang]}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {selectedCountryData.description[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedCountryData.programs.map((program) => (
                  <Badge key={program} variant="secondary" className="text-xs">
                    {program}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Simulation Types */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-purple-600" />
              {t("Types de Simulation", "Simulation Types")}
            </h3>
            <p className="text-muted-foreground">
              {t("Choisissez le type de simulation qui correspond à vos besoins", "Choose the simulation type that matches your needs")}
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder={t("Rechercher une simulation...", "Search for a simulation...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex gap-4">
              <Select value={selectedSimulationType} onValueChange={setSelectedSimulationType}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder={t("Type de simulation", "Simulation type")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("Tous les types", "All types")}</SelectItem>
                  <SelectItem value="language-test">{t("Tests de langue", "Language tests")}</SelectItem>
                  <SelectItem value="ai-interview">{t("Entretiens IA", "AI interviews")}</SelectItem>
                  <SelectItem value="provincial">{t("Programmes provinciaux", "Provincial programs")}</SelectItem>
                  <SelectItem value="calculator">{t("Calculateurs", "Calculators")}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder={t("Niveau", "Level")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("Tous", "All")}</SelectItem>
                  <SelectItem value="A1">A1</SelectItem>
                  <SelectItem value="A2">A2</SelectItem>
                  <SelectItem value="B1">B1</SelectItem>
                  <SelectItem value="B2">B2</SelectItem>
                  <SelectItem value="C1">C1</SelectItem>
                  <SelectItem value="C2">C2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="text-sm text-muted-foreground mb-6">
            {t("Trouvé", "Found")} {filteredSimulations.length} {t("simulation(s)", "simulation(s)")}
          </div>

          {/* Simulations Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredSimulations.map((simulation) => {
              const IconComponent = simulation.icon
              return (
                <Card key={simulation.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 hover:border-blue-200">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {simulation.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mb-2 line-clamp-2">
                      {simulation.name[lang]}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {simulation.description[lang]}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="space-y-3 mb-6">
                      {simulation.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {simulation.duration}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {simulation.type}
                      </Badge>
                    </div>

                    <Button 
                      onClick={() => handleSimulationStart(simulation.id)}
                      className="w-full gap-2 transition-all hover:scale-105 bg-blue-600 hover:bg-blue-700"
                    >
                      <Play className="h-4 w-4" />
                      {t("Commencer la Simulation", "Start Simulation")}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            {t("Prêt à commencer votre simulation ?", "Ready to start your simulation?")}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {t("Choisissez votre pays et type de simulation pour commencer", "Choose your country and simulation type to get started")}
          </p>
          <Button 
            onClick={() => router.push("/test-niveau")}
            variant="secondary" 
            size="lg"
            className="gap-2 bg-white text-blue-600 hover:bg-gray-100"
          >
            <ArrowRight className="h-5 w-5" />
            {t("Retour aux tests", "Back to tests")}
          </Button>
        </div>
      </section>
    </div>
  )
}
