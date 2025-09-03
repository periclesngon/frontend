"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Coffee,
  Target,
  Zap,
  Trophy,
  Clock,
  BookOpen,
  Headphones,
  ArrowRight,
  Sparkles,
  Timer
} from "lucide-react"
import { useLang } from "./language-provider"
import Link from "next/link"
import Image from "next/image"

const dailyChallenges = [
  {
    id: 1,
    title: { fr: "Défi Vocabulaire Express", en: "Express Vocabulary Challenge" },
    description: { fr: "Apprenez 10 nouveaux mots en 5 minutes", en: "Learn 10 new words in 5 minutes" },
    reward: { fr: "50 XP + Badge Vocabulaire", en: "50 XP + Vocabulary Badge" },
    difficulty: "Facile",
    duration: "5 min",
    icon: <BookOpen className="h-5 w-5" />,
    color: "from-green-500/10 to-emerald-500/10",
    borderColor: "border-green-500/20"
  },
  {
    id: 2,
    title: { fr: "Écoute Active", en: "Active Listening" },
    description: { fr: "Compréhension orale avec audio natif", en: "Listening comprehension with native audio" },
    reward: { fr: "75 XP + Badge Écoute", en: "75 XP + Listening Badge" },
    difficulty: "Moyen",
    duration: "10 min",
    icon: <Headphones className="h-5 w-5" />,
    color: "from-blue-500/10 to-cyan-500/10",
    borderColor: "border-blue-500/20"
  },
  {
    id: 3,
    title: { fr: "Expression Rapide", en: "Quick Expression" },
    description: { fr: "Construisez 5 phrases complexes", en: "Build 5 complex sentences" },
    reward: { fr: "100 XP + Badge Expression", en: "100 XP + Expression Badge" },
    difficulty: "Difficile",
    duration: "15 min",
    icon: <Zap className="h-5 w-5" />,
    color: "from-purple-500/10 to-pink-500/10",
    borderColor: "border-purple-500/20"
  }
]

const ambientBackgrounds = [
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1400&auto=format&fit=crop", // Library
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1400&auto=format&fit=crop", // Cafe
  "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1400&auto=format&fit=crop", // Nature
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop"  // Modern workspace
]

export default function EnhancedHero() {
  const { t, lang } = useLang()
  const [studyTimer, setStudyTimer] = useState(0) // seconds
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [selectedChallenge, setSelectedChallenge] = useState(dailyChallenges[0])
  const [currentBackground, setCurrentBackground] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Change background every 30 seconds
    const bgInterval = setInterval(() => {
      setCurrentBackground((prev) => (prev + 1) % ambientBackgrounds.length)
    }, 30000)

    return () => clearInterval(bgInterval)
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (isTimerRunning) {
      interval = setInterval(() => {
        setStudyTimer((prev) => prev + 1)
      }, 1000)
    } else if (interval) {
      clearInterval(interval)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isTimerRunning])

  if (!mounted) {
    return null
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning)
  }

  const resetTimer = () => {
    setStudyTimer(0)
    setIsTimerRunning(false)
  }

  return (
    <section className="py-10 relative overflow-hidden">
      {/* Section Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          key={ambientBackgrounds[currentBackground]}
          src={ambientBackgrounds[currentBackground]}
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        {/* Readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/75 to-background/90" />
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Study Timer Card */}
        <Card className="lg:col-span-1 overflow-hidden hover:shadow-lg transition-all duration-300">
          <div className="relative h-48 overflow-hidden">
            <Image
              src={ambientBackgrounds[currentBackground]}
              alt="Study Environment"
              fill
              className="object-cover transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            
            {/* Timer Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <div className="text-center space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <Timer className="h-5 w-5" />
                  <span className="text-sm font-medium">
                    {lang === "fr" ? "Session d'étude" : "Study Session"}
                  </span>
                </div>
                
                <div className="text-4xl font-mono font-bold tracking-wider">
                  {formatTime(studyTimer)}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={toggleTimer}
                    className="bg-[#2ECC71] hover:bg-[#2ECC71]/90 text-black"
                  >
                    {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={resetTimer}
                    className="border-white/60 text-white hover:bg-white/10 dark:border-white/60 dark:text-white dark:hover:bg-white/10 bg-white/10 text-black hover:bg-white/20 dark:bg-transparent"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {lang === "fr" ? "Objectif quotidien" : "Daily Goal"}
                </span>
                <span className="font-semibold">15 min</span>
              </div>
              
              <Progress value={(studyTimer / 900) * 100} className="h-2" />
              
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Coffee className="h-3 w-3" />
                <span>
                  {lang === "fr" 
                    ? "Prenez une pause toutes les 25 minutes" 
                    : "Take a break every 25 minutes"
                  }
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Challenge Card */}
        <Card className="lg:col-span-2 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5 text-[#2ECC71]" />
                    <h3 className="text-xl font-bold">
                      {lang === "fr" ? "Défi du jour" : "Daily Challenge"}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {lang === "fr" 
                      ? "Complétez votre défi quotidien pour gagner des récompenses"
                      : "Complete your daily challenge to earn rewards"
                    }
                  </p>
                </div>
                
                <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-[#2ECC71]/20">
                  {lang === "fr" ? "Nouveau" : "New"}
                </Badge>
              </div>

              {/* Challenge Selection */}
              <div className="grid md:grid-cols-3 gap-3">
                {dailyChallenges.map((challenge) => (
                  <button
                    key={challenge.id}
                    onClick={() => setSelectedChallenge(challenge)}
                    className={`p-4 rounded-lg border transition-all text-left ${
                      selectedChallenge.id === challenge.id
                        ? `bg-gradient-to-br ${challenge.color} ${challenge.borderColor} border-2`
                        : "border-gray-200 dark:border-gray-700 bg-card hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {challenge.icon}
                      <span className="font-semibold text-sm">
                        {lang === "fr" ? challenge.title.fr : challenge.title.en}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        {lang === "fr" ? challenge.description.fr : challenge.description.en}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {challenge.difficulty}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {challenge.duration}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Challenge Details */}
              <div className={`p-4 rounded-lg bg-gradient-to-br ${selectedChallenge.color} border ${selectedChallenge.borderColor}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold mb-1">
                      {lang === "fr" ? selectedChallenge.title.fr : selectedChallenge.title.en}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {lang === "fr" ? selectedChallenge.description.fr : selectedChallenge.description.en}
                    </p>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-[#2ECC71]" />
                      <span className="text-sm font-medium">
                        {lang === "fr" ? selectedChallenge.reward.fr : selectedChallenge.reward.en}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Button className="bg-[#2ECC71] hover:bg-[#2ECC71]/90 text-black gap-2">
                      <Play className="h-4 w-4" />
                      {lang === "fr" ? "Commencer" : "Start"}
                    </Button>
                    <div className="text-center">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {selectedChallenge.duration}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3">
                <Link href="/tests">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Target className="h-4 w-4" />
                    {lang === "fr" ? "Tests rapides" : "Quick Tests"}
                  </Button>
                </Link>
                <Link href="/cours">
                  <Button variant="outline" size="sm" className="gap-2">
                    <BookOpen className="h-4 w-4" />
                    {lang === "fr" ? "Continuer le cours" : "Continue Course"}
                  </Button>
                </Link>
                <Link href="/live">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Headphones className="h-4 w-4" />
                    {lang === "fr" ? "Session live" : "Live Session"}
                  </Button>
                </Link>
                <Link href="/tests/all">
                  <Button variant="outline" size="sm" className="gap-2">
                    <ArrowRight className="h-4 w-4" />
                    {lang === "fr" ? "Voir tout" : "View All"}
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
