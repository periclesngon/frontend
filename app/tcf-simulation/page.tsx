"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { 
  Clock, 
  Volume2, 
  FileText, 
  PenTool, 
  GraduationCap,
  Play,
  Pause,
  Flag,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Settings,
  Monitor,
  Headphones,
  Mic,
  RotateCcw,
  Save
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import { useSearchParams, useRouter } from "next/navigation"

const examSections = {
  starter: [
    {
      id: "comprehension_orale",
      name: { fr: "Compréhension orale", en: "Listening Comprehension" },
      icon: Volume2,
      duration: 5,
      questions: 10,
      color: "#007BFF"
    },
    {
      id: "comprehension_ecrite", 
      name: { fr: "Compréhension écrite", en: "Reading Comprehension" },
      icon: FileText,
      duration: 7,
      questions: 15,
      color: "#16A085"
    },
    {
      id: "grammaire",
      name: { fr: "Grammaire", en: "Grammar" },
      icon: GraduationCap,
      duration: 3,
      questions: 5,
      color: "#8E44AD"
    }
  ]
}

export default function TCFSimulationPage() {
  const { lang } = useLang()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState("instructions")
  const [currentSection, setCurrentSection] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set())

  const testType = searchParams.get("type") || "starter"
  const sections = examSections[testType as keyof typeof examSections] || examSections.starter
  const totalDuration = sections.reduce((acc, section) => acc + section.duration, 0)
  const totalQuestions = sections.reduce((acc, section) => acc + section.questions, 0)

  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const handleStartExam = () => {
    setCurrentStep("exam")
    setTimeLeft(sections[currentSection].duration * 60)
  }

  const handleNextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1)
      setTimeLeft(sections[currentSection + 1].duration * 60)
      setAnswers({})
    } else {
      setCurrentStep("results")
    }
  }

  const handlePreviousSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
      setTimeLeft(sections[currentSection - 1].duration * 60)
    }
  }

  const handleFinishExam = () => {
    setCurrentStep("results")
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  const toggleFlag = (questionIndex: number) => {
    const newFlagged = new Set(flaggedQuestions)
    if (newFlagged.has(questionIndex)) {
      newFlagged.delete(questionIndex)
    } else {
      newFlagged.add(questionIndex)
    }
    setFlaggedQuestions(newFlagged)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (currentStep === "instructions") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#007BFF] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">TCF</span>
                  </div>
                  <span className="font-semibold text-foreground">
                    {t("Simulation TCF", "TCF Simulation")}
                  </span>
                </div>
                <Badge variant="outline" className="border-gray-200 dark:border-gray-700 text-foreground">
                  {t("Découverte", "Discovery")}
                </Badge>
              </div>
              <Button variant="outline" onClick={() => router.push("/test-niveau")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("Retour", "Back")}
              </Button>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Instructions Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#8E44AD]/10 text-[#8E44AD] rounded-full text-sm font-medium mb-6">
              <Monitor className="h-4 w-4" />
              {t("Simulation TCF/TEF", "TCF/TEF Simulation")}
            </div>
            <h1 className="text-3xl font-bold mb-4 text-foreground">
              {t("Veuillez lire attentivement les instructions avant de commencer", "Please read the instructions carefully before starting")}
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Exam Overview */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#007BFF]" />
                  <CardTitle className="text-foreground">
                    {t("Aperçu de l'examen", "Exam Overview")}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("Durée totale", "Total duration")}</span>
                  <span className="font-semibold text-foreground">{totalDuration} {t("minutes", "minutes")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("Questions", "Questions")}</span>
                  <span className="font-semibold text-foreground">{totalQuestions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("Sections", "Sections")}</span>
                  <span className="font-semibold text-foreground">{sections.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("Type", "Type")}</span>
                  <span className="font-semibold text-foreground">
                    {t("Découverte", "Discovery")}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Technical Verification */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-[#16A085]" />
                  <CardTitle className="text-foreground">
                    {t("Vérification technique", "Technical Verification")}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-[#2ECC71]" />
                  <span className="text-foreground">{t("Casque audio fonctionnel", "Functional audio headset")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-[#2ECC71]" />
                  <span className="text-foreground">{t("Microphone testé", "Microphone tested")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-[#2ECC71]" />
                  <span className="text-foreground">{t("Connexion stable", "Stable connection")}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Exam Structure */}
          <Card className="border-gray-200 dark:border-gray-700 mb-12">
            <CardHeader>
              <CardTitle className="text-foreground">
                {t("Structure de l'examen", "Exam Structure")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sections.map((section, index) => {
                  const Icon = section.icon
                  return (
                    <div key={section.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-gray-200 dark:border-gray-700">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: section.color }}>
                        {index + 1}
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full" style={{ backgroundColor: `${section.color}20` }}>
                          <Icon className="h-5 w-5" style={{ color: section.color }} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {lang === "fr" ? section.name.fr : section.name.en}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {section.questions} {t("questions", "questions")} • {section.duration} {t("minutes", "minutes")}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Important Rules */}
          <Card className="border-gray-200 dark:border-gray-700 mb-12">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#E74C3C]" />
                <CardTitle className="text-foreground">
                  {t("Règles importantes", "Important Rules")}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-[#E74C3C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground">
                    {t("Il est interdit de quitter la page pendant l'examen", "It is forbidden to leave the page during the exam")}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-[#E74C3C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground">
                    {t("Chaque section a un temps limité", "Each section has a limited time")}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-[#E74C3C] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground">
                    {t("Les réponses sont sauvegardées automatiquement", "Answers are saved automatically")}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Start Button */}
          <div className="text-center">
            <Button 
              size="lg" 
              onClick={handleStartExam}
              className="px-8 py-3 text-lg"
            >
              <Play className="h-5 w-5 mr-2" />
              {t("Commencer l'examen", "Start the exam")}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "exam") {
    const currentSectionData = sections[currentSection]
    
    return (
      <div className="min-h-screen bg-background">
        {/* Exam Header */}
        <header className="bg-card border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#007BFF] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">TCF</span>
                  </div>
                  <span className="font-semibold text-foreground">
                    {t("Simulation TCF", "TCF Simulation")}
                  </span>
                </div>
                <Badge variant="outline" className="border-gray-200 dark:border-gray-700 text-foreground">
                  {lang === "fr" ? currentSectionData.name.fr : currentSectionData.name.en}
                </Badge>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-muted rounded-lg">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono font-semibold text-foreground">
                    {formatTime(timeLeft)}
                  </span>
                </div>
                <Button variant="outline" size="sm" onClick={togglePause}>
                  {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Main Content */}
          <main className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              {/* Section Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: `${currentSectionData.color}20` }}>
                    <currentSectionData.icon className="h-6 w-6" style={{ color: currentSectionData.color }} />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">
                      {lang === "fr" ? currentSectionData.name.fr : currentSectionData.name.en}
                    </h1>
                    <p className="text-muted-foreground">
                      {t("Section", "Section")} {currentSection + 1} {t("sur", "of")} {sections.length}
                    </p>
                  </div>
                </div>
                
                <Progress 
                  value={((currentSection + 1) / sections.length) * 100} 
                  className="h-2"
                />
              </div>

              {/* Question Content */}
              <Card className="border-gray-200 dark:border-gray-700 mb-6">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">
                        {t("Question", "Question")} 1 {t("sur", "of")} {currentSectionData.questions}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleFlag(1)}
                        className={flaggedQuestions.has(1) ? "bg-yellow-100 border-yellow-300 dark:bg-yellow-900/20 dark:border-yellow-700" : ""}
                      >
                        <Flag className={`h-4 w-4 ${flaggedQuestions.has(1) ? "text-yellow-600 dark:text-yellow-400 fill-current" : ""}`} />
                      </Button>
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-4 text-foreground">
                      {t("Question d'exemple pour la section", "Sample question for the section")} {lang === "fr" ? currentSectionData.name.fr : currentSectionData.name.en}
                    </h3>
                    
                    <div className="space-y-4">
                      <RadioGroup value={answers["q1"] || ""} onValueChange={(value) => setAnswers({...answers, "q1": value})}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="a" id="q1a" />
                          <Label htmlFor="q1a" className="text-foreground">
                            {t("Option A - Réponse d'exemple", "Option A - Sample answer")}
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="b" id="q1b" />
                          <Label htmlFor="q1b" className="text-foreground">
                            {t("Option B - Réponse d'exemple", "Option B - Sample answer")}
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="c" id="q1c" />
                          <Label htmlFor="q1c" className="text-foreground">
                            {t("Option C - Réponse d'exemple", "Option C - Sample answer")}
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="d" id="q1d" />
                          <Label htmlFor="q1d" className="text-foreground">
                            {t("Option D - Réponse d'exemple", "Option D - Sample answer")}
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={handlePreviousSection}
                  disabled={currentSection === 0}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {t("Section précédente", "Previous section")}
                </Button>
                
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Save className="h-4 w-4 mr-2" />
                    {t("Sauvegarder", "Save")}
                  </Button>
                  
                  {currentSection < sections.length - 1 ? (
                    <Button onClick={handleNextSection}>
                      {t("Section suivante", "Next section")}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={handleFinishExam}>
                      {t("Terminer l'examen", "Finish exam")}
                      <CheckCircle className="h-4 w-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="w-80 bg-muted/30 border-l border-gray-200 dark:border-gray-700 p-6">
            <div className="space-y-6">
              {/* Progress Overview */}
              <Card className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-foreground">
                    {t("Progression", "Progress")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {sections.map((section, index) => {
                    const Icon = section.icon
                    const isActive = index === currentSection
                    const isCompleted = index < currentSection
                    
                    return (
                      <div
                        key={section.id}
                        className={`flex items-center gap-3 p-2 rounded-lg ${
                          isActive ? 'bg-primary/10 border border-primary/20' : ''
                        }`}
                      >
                        <div
                          className="p-1.5 rounded"
                          style={{ backgroundColor: `${section.color}20` }}
                        >
                          <Icon className="h-4 w-4" style={{ color: section.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-foreground">
                            {lang === "fr" ? section.name.fr : section.name.en}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {section.questions} {t("questions", "questions")} • {section.duration} min
                          </div>
                        </div>
                        {isCompleted && <CheckCircle className="h-4 w-4 text-green-500" />}
                        {isActive && <div className="w-2 h-2 bg-primary rounded-full" />}
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Time Remaining */}
              <Card className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-foreground">
                    {t("Temps restant", "Time remaining")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground mb-2">
                      {formatTime(timeLeft)}
                    </div>
                    <Progress value={(timeLeft / (currentSectionData.duration * 60)) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-foreground">
                    {t("Actions rapides", "Quick actions")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Flag className="h-4 w-4 mr-2" />
                    {t("Questions marquées", "Flagged questions")}
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    {t("Recommencer", "Restart")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </div>
    )
  }

  if (currentStep === "results") {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-4 text-foreground">
              {t("Félicitations !", "Congratulations!")}
            </h1>
            <p className="text-muted-foreground">
              {t("Vous avez terminé votre test de niveau", "You have completed your level test")}
            </p>
          </div>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-[#007BFF] mb-2">
                  {t("Niveau A2", "Level A2")}
                </div>
                <p className="text-muted-foreground">
                  {t("Niveau élémentaire avancé", "Upper elementary level")}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-foreground mb-1">85%</div>
                  <div className="text-sm text-muted-foreground">{t("Score global", "Overall score")}</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-foreground mb-1">15</div>
                  <div className="text-sm text-muted-foreground">{t("Minutes", "Minutes")}</div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="font-semibold text-foreground">{t("Détails par section", "Section details")}</h3>
                {sections.map((section, index) => (
                  <div key={section.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full" style={{ backgroundColor: `${section.color}20` }}>
                        <section.icon className="h-4 w-4" style={{ color: section.color }} />
                      </div>
                      <span className="text-foreground">
                        {lang === "fr" ? section.name.fr : section.name.en}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-foreground">90%</div>
                      <div className="text-xs text-muted-foreground">
                        {section.questions} {t("questions", "questions")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center space-y-4">
                <Button size="lg" onClick={() => router.push("/test-niveau")}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {t("Retour aux tests", "Back to tests")}
                </Button>
                <div className="text-sm text-muted-foreground">
                  {t("Vos résultats ont été sauvegardés", "Your results have been saved")}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return null
}
