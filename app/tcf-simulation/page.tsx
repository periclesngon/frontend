"use client"

import React, { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Clock, 
  Volume2, 
  FileText, 
  PenTool, 
  MessageCircle,
  GraduationCap,
  Play,
  Pause,
  SkipForward,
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
  Save,
  Send
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import { useSearchParams } from "next/navigation"
import Image from "next/image"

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
  ],
  intermediate: [
    {
      id: "comprehension_orale",
      name: { fr: "Compréhension orale", en: "Listening Comprehension" },
      icon: Volume2,
      duration: 15,
      questions: 25,
      color: "#007BFF"
    },
    {
      id: "comprehension_ecrite",
      name: { fr: "Compréhension écrite", en: "Reading Comprehension" },
      icon: FileText,
      duration: 20,
      questions: 30,
      color: "#16A085"
    },
    {
      id: "grammaire",
      name: { fr: "Grammaire", en: "Grammar" },
      icon: GraduationCap,
      duration: 8,
      questions: 20,
      color: "#8E44AD"
    },
    {
      id: "vocabulaire",
      name: { fr: "Vocabulaire", en: "Vocabulary" },
      icon: FileText,
      duration: 2,
      questions: 5,
      color: "#2ECC71"
    }
  ],
  advanced: [
    {
      id: "comprehension_orale",
      name: { fr: "Compréhension orale", en: "Listening Comprehension" },
      icon: Volume2,
      duration: 25,
      questions: 35,
      color: "#007BFF"
    },
    {
      id: "comprehension_ecrite",
      name: { fr: "Compréhension écrite", en: "Reading Comprehension" },
      icon: FileText,
      duration: 35,
      questions: 40,
      color: "#16A085"
    },
    {
      id: "grammaire",
      name: { fr: "Grammaire", en: "Grammar" },
      icon: GraduationCap,
      duration: 15,
      questions: 30,
      color: "#8E44AD"
    },
    {
      id: "vocabulaire",
      name: { fr: "Vocabulaire", en: "Vocabulary" },
      icon: FileText,
      duration: 5,
      questions: 10,
      color: "#2ECC71"
    },
    {
      id: "expression_ecrite",
      name: { fr: "Expression écrite", en: "Written Expression" },
      icon: PenTool,
      duration: 8,
      questions: 2,
      color: "#F39C12"
    },
    {
      id: "expression_orale",
      name: { fr: "Expression orale", en: "Oral Expression" },
      icon: MessageCircle,
      duration: 2,
      questions: 3,
      color: "#E74C3C"
    }
  ]
}

// Mock question data
const mockQuestions = {
  comprehension_orale: [
    {
      id: 1,
      type: "multiple_choice",
      audio: "/audio/sample1.mp3",
      transcript: { 
        fr: "Écoutez l'enregistrement et choisissez la bonne réponse.",
        en: "Listen to the recording and choose the correct answer."
      },
      question: {
        fr: "Où va Marie ce soir ?",
        en: "Where is Marie going tonight?"
      },
      options: [
        { fr: "Au cinéma", en: "To the cinema" },
        { fr: "Au restaurant", en: "To the restaurant" },
        { fr: "Chez des amis", en: "To friends' house" },
        { fr: "À la maison", en: "At home" }
      ],
      correct: 1,
      level: "A2"
    },
    {
      id: 2,
      type: "multiple_choice",
      audio: "/audio/sample2.mp3",
      transcript: {
        fr: "Écoutez le dialogue et répondez à la question.",
        en: "Listen to the dialogue and answer the question."
      },
      question: {
        fr: "Quel est le problème avec la voiture ?",
        en: "What is the problem with the car?"
      },
      options: [
        { fr: "Elle ne démarre pas", en: "It won't start" },
        { fr: "Elle n'a plus d'essence", en: "It's out of gas" },
        { fr: "Les pneus sont crevés", en: "The tires are flat" },
        { fr: "Le moteur fait du bruit", en: "The engine is noisy" }
      ],
      correct: 0,
      level: "B1"
    }
  ],
  comprehension_ecrite: [
    {
      id: 1,
      type: "multiple_choice",
      text: {
        fr: "Marie travaille dans une entreprise de marketing depuis trois ans. Elle aime son travail mais elle voudrait évoluer professionnellement. Elle hésite entre deux options : demander une promotion dans son entreprise actuelle ou chercher un nouveau poste ailleurs.",
        en: "Marie has been working in a marketing company for three years. She likes her job but would like to advance professionally. She's hesitating between two options: asking for a promotion in her current company or looking for a new position elsewhere."
      },
      question: {
        fr: "Que veut faire Marie ?",
        en: "What does Marie want to do?"
      },
      options: [
        { fr: "Changer de métier", en: "Change careers" },
        { fr: "Évoluer professionnellement", en: "Advance professionally" },
        { fr: "Quitter son travail", en: "Quit her job" },
        { fr: "Créer son entreprise", en: "Start her own business" }
      ],
      correct: 1,
      level: "B1"
    }
  ],
  grammaire: [
    {
      id: 1,
      type: "multiple_choice",
      question: {
        fr: "Complétez la phrase : « Si j'avais de l'argent, je _____ en voyage. »",
        en: "Complete the sentence: \"If I had money, I _____ travel.\""
      },
      options: [
        { fr: "pars", en: "go" },
        { fr: "partais", en: "went" },
        { fr: "partirais", en: "would go" },
        { fr: "suis parti", en: "have gone" }
      ],
      correct: 2,
      level: "B2"
    }
  ],
  expression_ecrite: [
    {
      id: 1,
      type: "essay",
      question: {
        fr: "Rédigez un texte de 120-150 mots sur le sujet suivant : « Les avantages et inconvénients des réseaux sociaux »",
        en: "Write a text of 120-150 words on the following topic: \"The advantages and disadvantages of social media\""
      },
      wordLimit: 150,
      timeLimit: 8,
      level: "B2"
    }
  ]
}

export default function TCFSimulationPage() {
  const { lang } = useLang()
  const searchParams = useSearchParams()
  const testType = searchParams.get('type') || 'starter'
  
  const [examStarted, setExamStarted] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [sectionTimeRemaining, setSectionTimeRemaining] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set())
  const [isPlaying, setIsPlaying] = useState(false)
  const [examCompleted, setExamCompleted] = useState(false)
  
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)
  const sections = examSections[testType as keyof typeof examSections] || examSections.starter
  const currentSectionData = sections[currentSection]
  
  // Timer effect
  useEffect(() => {
    if (examStarted && !examCompleted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1)
        setSectionTimeRemaining(prev => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [examStarted, examCompleted, timeRemaining])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const startExam = () => {
    setExamStarted(true)
    const totalTime = sections.reduce((acc, section) => acc + section.duration * 60, 0)
    setTimeRemaining(totalTime)
    setSectionTimeRemaining(sections[0].duration * 60)
  }

  const nextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1)
      setCurrentQuestion(0)
      setSectionTimeRemaining(sections[currentSection + 1].duration * 60)
    } else {
      setExamCompleted(true)
    }
  }

  const nextQuestion = () => {
    const sectionQuestions = mockQuestions[currentSectionData.id as keyof typeof mockQuestions] || []
    if (currentQuestion < sectionQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      nextSection()
    }
  }

  const finishExam = () => {
    try {
      setExamCompleted(true)
      // Save exam results to localStorage or send to server
      const examData = {
        answers,
        timeUsed: sections.reduce((acc, section) => acc + section.duration * 60, 0) - timeRemaining,
        totalTime: sections.reduce((acc, section) => acc + section.duration * 60, 0),
        sections: sections.length,
        completedAt: new Date().toISOString()
      }
      localStorage.setItem('tcf_exam_results', JSON.stringify(examData))
    } catch (error) {
      console.error('Error finishing exam:', error)
      // Fallback: just set completed state
      setExamCompleted(true)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleAnswer = (answer: any) => {
    const questionKey = `${currentSectionData.id}_${currentQuestion}`
    setAnswers(prev => ({ ...prev, [questionKey]: answer }))
  }

  const toggleFlag = () => {
    const questionKey = `${currentSectionData.id}_${currentQuestion}`
    setFlaggedQuestions(prev => {
      const newFlags = new Set(prev)
      if (newFlags.has(questionKey)) {
        newFlags.delete(questionKey)
      } else {
        newFlags.add(questionKey)
      }
      return newFlags
    })
  }

  if (!examStarted) {
    return <ExamInstructions sections={sections} onStart={startExam} testType={testType} />
  }

  if (examCompleted) {
    return <ExamResults />
  }

  const sectionQuestions = mockQuestions[currentSectionData.id as keyof typeof mockQuestions] || []
  const currentQuestionData = sectionQuestions[currentQuestion]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Exam Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-border shadow-sm sticky top-0 z-50">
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
              <Badge variant="outline" className="border-border text-foreground bg-background">
                {t("Niveau", "Level")} {testType === 'starter' ? 'A1-A2' : testType === 'intermediate' ? 'A1-B2' : 'A1-C2'}
              </Badge>
            </div>

            <div className="flex items-center gap-6">
              {/* Section Progress */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {t("Section", "Section")} {currentSection + 1}/{sections.length}
                </span>
                <Progress value={(currentSection / sections.length) * 100} className="w-20" />
              </div>

              {/* Time */}
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">{t("Section", "Section")}</div>
                  <div className={`font-mono text-sm font-bold ${sectionTimeRemaining < 60 ? 'text-red-500' : 'text-foreground'}`}>
                    {formatTime(sectionTimeRemaining)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">{t("Total", "Total")}</div>
                  <div className={`font-mono text-sm font-bold ${timeRemaining < 300 ? 'text-red-500' : 'text-foreground'}`}>
                    {formatTime(timeRemaining)}
                  </div>
                </div>
              </div>

              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Question Panel */}
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Section Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${currentSectionData.color}20` }}
                >
                  <currentSectionData.icon className="h-5 w-5" style={{ color: currentSectionData.color }} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">
                    {lang === "fr" ? currentSectionData.name.fr : currentSectionData.name.en}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {t("Question", "Question")} {currentQuestion + 1}/{sectionQuestions.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Question Content */}
            {currentQuestionData && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  {/* Audio Player for Listening */}
                  {currentSectionData.id === 'comprehension_orale' && (
                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </Button>
                        <div className="flex-1">
                          <div className="text-sm font-medium mb-1">
                            {t("Enregistrement audio", "Audio recording")}
                          </div>
                          <Progress value={30} className="h-2" />
                        </div>
                        <div className="text-sm text-muted-foreground">0:45 / 2:30</div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {lang === "fr" ? currentQuestionData.transcript.fr : currentQuestionData.transcript.en}
                      </p>
                    </div>
                  )}

                  {/* Reading Text */}
                  {currentSectionData.id === 'comprehension_ecrite' && currentQuestionData.text && (
                    <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                      <p className="leading-relaxed">
                        {lang === "fr" ? currentQuestionData.text.fr : currentQuestionData.text.en}
                      </p>
                    </div>
                  )}

                  {/* Question */}
                  <div className="mb-6">
                    <h3 className="text-lg font-medium mb-4">
                      {lang === "fr" ? currentQuestionData.question.fr : currentQuestionData.question.en}
                    </h3>

                    {/* Multiple Choice */}
                    {currentQuestionData.type === 'multiple_choice' && (
                      <RadioGroup
                        value={answers[`${currentSectionData.id}_${currentQuestion}`] || ""}
                        onValueChange={handleAnswer}
                      >
                        {currentQuestionData.options.map((option, index) => (
                          <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50">
                            <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                            <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                              <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                              {lang === "fr" ? option.fr : option.en}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    )}

                    {/* Essay Question */}
                    {currentQuestionData.type === 'essay' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{t("Limite de mots", "Word limit")}: {currentQuestionData.wordLimit}</span>
                          <span>{t("Mots écrits", "Words written")}: 0/{currentQuestionData.wordLimit}</span>
                        </div>
                        <Textarea
                          placeholder={t("Rédigez votre réponse ici...", "Write your answer here...")}
                          className="min-h-[200px] resize-none"
                          value={answers[`${currentSectionData.id}_${currentQuestion}`] || ""}
                          onChange={(e) => handleAnswer(e.target.value)}
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("Précédent", "Previous")}
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={toggleFlag}
                  className={flaggedQuestions.has(`${currentSectionData.id}_${currentQuestion}`) ? 'bg-yellow-100' : ''}
                >
                  <Flag className="h-4 w-4" />
                </Button>
              </div>

              <Button onClick={currentQuestion === sectionQuestions.length - 1 && currentSection === sections.length - 1 ? finishExam : nextQuestion}>
                {currentQuestion === sectionQuestions.length - 1 ? (
                  currentSection === sections.length - 1 ? (
                    <>
                      {t("Terminer", "Finish")}
                      <CheckCircle className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      {t("Section suivante", "Next section")}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )
                ) : (
                  <>
                    {t("Suivant", "Next")}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="w-80 bg-muted/30 border-l p-6">
          <div className="space-y-6">
            {/* Progress Overview */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">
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
                        <div className="text-sm font-medium">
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

            {/* Quick Tips */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">
                  {t("Conseils", "Tips")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-[#2ECC71] rounded-full mt-2" />
                    <span>{t("Lisez attentivement chaque question", "Read each question carefully")}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-[#007BFF] rounded-full mt-2" />
                    <span>{t("Gérez votre temps efficacement", "Manage your time effectively")}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-[#F39C12] rounded-full mt-2" />
                    <span>{t("Marquez les questions difficiles", "Flag difficult questions")}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  )
}

function ExamInstructions({ sections, onStart, testType }: { sections: any[], onStart: () => void, testType: string }) {
  const { lang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#007BFF]/10 text-[#007BFF] rounded-full text-sm font-medium mb-4">
            <Monitor className="h-4 w-4" />
            {t("Simulation TCF/TEF", "TCF/TEF Simulation")}
          </div>
          <h1 className="text-3xl font-bold mb-4">
            {t("Instructions de l'examen", "Exam Instructions")}
          </h1>
          <p className="text-muted-foreground">
            {t("Veuillez lire attentivement les instructions avant de commencer", "Please read the instructions carefully before starting")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Exam Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t("Aperçu de l'examen", "Exam Overview")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-medium">{t("Durée totale", "Total duration")}</div>
                  <div className="text-muted-foreground">
                    {sections.reduce((acc, section) => acc + section.duration, 0)} {t("minutes", "minutes")}
                  </div>
                </div>
                <div>
                  <div className="font-medium">{t("Sections", "Sections")}</div>
                  <div className="text-muted-foreground">{sections.length}</div>
                </div>
                <div>
                  <div className="font-medium">{t("Questions", "Questions")}</div>
                  <div className="text-muted-foreground">
                    {sections.reduce((acc, section) => acc + section.questions, 0)}
                  </div>
                </div>
                <div>
                  <div className="font-medium">{t("Type", "Type")}</div>
                  <div className="text-muted-foreground">
                    {testType === 'starter' ? t('Découverte', 'Discovery') : 
                     testType === 'intermediate' ? t('Complet', 'Complete') : 
                     t('Simulation', 'Simulation')}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Equipment Check */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                {t("Vérification technique", "Technical Check")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Headphones className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{t("Casque audio fonctionnel", "Working headphones")}</span>
                <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
              </div>
              <div className="flex items-center gap-3">
                <Mic className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{t("Microphone testé", "Tested microphone")}</span>
                <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
              </div>
              <div className="flex items-center gap-3">
                <Monitor className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{t("Connexion stable", "Stable connection")}</span>
                <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sections */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{t("Structure de l'examen", "Exam Structure")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sections.map((section, index) => {
                const Icon = section.icon
                return (
                  <div key={section.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${section.color}20` }}
                      >
                        <Icon className="h-4 w-4" style={{ color: section.color }} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">
                        {lang === "fr" ? section.name.fr : section.name.en}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {section.questions} {t("questions", "questions")} • {section.duration} {t("minutes", "minutes")}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Rules */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              {t("Règles importantes", "Important Rules")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2" />
                {t("Il est interdit de quitter la page pendant l'examen", "You cannot leave the page during the exam")}
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2" />
                {t("Chaque section a un temps limité", "Each section has a time limit")}
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2" />
                {t("Les réponses sont sauvegardées automatiquement", "Answers are saved automatically")}
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2" />
                {t("Vous pouvez marquer les questions difficiles", "You can flag difficult questions")}
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2" />
                {t("Vous pouvez revenir aux questions précédentes", "You can return to previous questions")}
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Start Button */}
        <div className="text-center">
          <Button size="lg" onClick={onStart} className="gap-2">
            <Play className="h-5 w-5" />
            {t("Commencer l'examen", "Start Exam")}
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            {t("L'examen commencera immédiatement après avoir cliqué", "The exam will start immediately after clicking")}
          </p>
        </div>
      </div>
    </div>
  )
}

function ExamResults() {
  const { lang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const handleViewReport = () => {
    try {
      // Navigate to report page
      window.location.href = '/tcf-simulation/rapport'
    } catch (error) {
      console.error('Navigation error:', error)
      // Fallback: try using router
      window.location.href = '/tcf-simulation/rapport'
    }
  }

  const handleGoHome = () => {
    try {
      window.location.href = '/home'
    } catch (error) {
      console.error('Navigation error:', error)
      window.location.href = '/home'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 p-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-4">
            {t("Félicitations !", "Congratulations!")}
          </h1>
          <p className="text-muted-foreground">
            {t("Vous avez terminé votre test de niveau", "You have completed your level test")}
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-[#007BFF] mb-2">B2</div>
              <div className="text-lg">{t("Niveau intermédiaire avancé", "Upper intermediate level")}</div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">85%</div>
                <div className="text-sm text-muted-foreground">{t("Score global", "Overall score")}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">42/50</div>
                <div className="text-sm text-muted-foreground">{t("Bonnes réponses", "Correct answers")}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-500">45min</div>
                <div className="text-sm text-muted-foreground">{t("Temps utilisé", "Time used")}</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="flex-1 gap-2" onClick={handleViewReport}>
                <FileText className="h-5 w-5" />
                {t("Voir le rapport détaillé", "View detailed report")}
              </Button>
              <Button size="lg" variant="outline" className="flex-1 gap-2" onClick={handleGoHome}>
                <ArrowLeft className="h-5 w-5" />
                {t("Retour à l'accueil", "Back to home")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
