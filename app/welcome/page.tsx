"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useLang } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Globe, Star, Shield, Sun, Moon, ArrowRight, Users, Award, BookOpen, Brain, Play, CheckCircle2, Zap, Target, TrendingUp, GraduationCap, Clock, Headphones, BarChart3, Smartphone, Monitor, Tablet } from "lucide-react"
import Image from "next/image"
import RedirectIfAuthenticated from "@/components/redirect-if-authenticated"

export default function WelcomePage() {
  const { lang, setLang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Mark that the welcome page has been seen
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("welcome_seen", "1")
      } catch {}
    }
  }, [])

  // Avoid hydration mismatch for theme icon
  useEffect(() => {
    setMounted(true)
  }, [])

  const cycleTheme = () => {
    if (theme === "dark") setTheme("light")
    else setTheme("dark")
  }

  // Enhanced image carousel with optimized high-quality images
  const images = [
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
      alt: "Students collaborating on language learning with modern technology",
      webp: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&fm=webp"
    },
    {
      src: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
      alt: "Modern classroom with digital learning tools and interactive displays",
      webp: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&fm=webp"
    },
    {
      src: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
      alt: "Professional language assessment and testing environment",
      webp: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&fm=webp"
    },
    {
      src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
      alt: "AI-powered language learning interface with adaptive feedback",
      webp: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&fm=webp"
    },
    {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
      alt: "Diverse group of students preparing for French language certification",
      webp: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&fm=webp"
    }
  ]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), 6000)
    return () => clearInterval(id)
  }, [])

  const features = [
    {
      icon: <Clock className="h-6 w-6" />,
      title: t("Simulations réalistes", "Realistic simulations"),
      description: t("Épreuves chronométrées avec conditions d'examen officielles", "Timed tests with official exam conditions"),
      color: "from-blue-500/10 to-blue-600/10 border-blue-500/20"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: t("IA avancée", "Advanced AI"),
      description: t("Feedback personnalisé et corrections intelligentes", "Personalized feedback and smart corrections"),
      color: "from-purple-500/10 to-purple-600/10 border-purple-500/20"
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: t("Sessions live", "Live sessions"),
      description: t("Ateliers interactifs avec experts certifiés", "Interactive workshops with certified experts"),
      color: "from-green-500/10 to-green-600/10 border-green-500/20"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: t("Suivi progressif", "Progress tracking"),
      description: t("Analyse détaillée de vos performances", "Detailed performance analytics"),
      color: "from-orange-500/10 to-orange-600/10 border-orange-500/20"
    }
  ]

  const stats = [
    { number: "1000+", label: t("Étudiants en croissance", "Growing students") },
    { number: "92%", label: t("Taux de réussite", "Success rate") },
    { number: "25+", label: t("Experts formateurs", "Expert trainers") },
    { number: "24/7", label: t("Support disponible", "Support available") }
  ]

  return (
    <RedirectIfAuthenticated>
      <main className="min-h-screen bg-background text-foreground">
      {/* Enhanced Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-700/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#2ECC71] to-[#27c066] flex items-center justify-center">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-xl cursor-default">
                TCF/TEF
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            <Link href="/privacy" aria-label={t("Confidentialité", "Privacy")} prefetch className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-200 focus:outline-none">
              <Shield className="h-4 w-4" /> {t("Confidentialité", "Privacy")}
            </Link>
            <Link href="/terms" aria-label={t("Conditions générales", "Terms and Conditions")} prefetch className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-200 focus:outline-none">
              <BookOpen className="h-4 w-4" /> {t("Conditions générales", "Terms and Conditions")}
            </Link>
            <Link href="/about" aria-label={t("À propos", "About")} prefetch className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-200 focus:outline-none">
              <Award className="h-4 w-4" /> {t("À propos", "About")}
            </Link>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              aria-label="Language"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm border border-gray-200 dark:border-gray-700 hover:bg-accent transition-colors"
              onClick={() => setLang?.(lang === "fr" ? "en" : "fr")}
            >
              <Globe className="h-4 w-4" /> {lang.toUpperCase()}
            </button>
            <button
              aria-label={`Switch theme (current: ${theme})`}
              onClick={cycleTheme}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-accent transition-colors"
            >
              {mounted && (theme === "light" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              ))}
            </button>
            <Link href="/inscription">
              <Button className="rounded-full bg-[#2ECC71] hover:bg-[#27c066] text-black font-medium">
              {t("Inscription", "Sign up")}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Full Width */}
      <section className="relative overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        
        <div className="container relative mx-auto max-w-screen-2xl px-4 md:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">

                
                <h1 className="font-bold text-4xl md:text-5xl xl:text-6xl leading-tight">
                  {t(" Reussissez votre", "Prepare your")}
                  <span className="block text-[#2ECC71]">TCF/TEF</span>
                  {t("avec assurance", "with confidence")}
            </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {t(
                    "Plateforme d'entraînement TCF/TEF innovante créer par Dr. Jean Merlin Mfondo, expert reconnu en didactique du français langue étrangère. Notre approche pédagogique combine la rigueur académique avec les dernières technologies d'intelligence artificielle pour vous offrir une préparation optimale. Bénéficiez de simulations d'examens ultra-réalistes, d'un feedback personnalisé instantané, de sessions live interactives avec des formateurs certifiés, et d'un suivi détaillé de vos progrès pour maximiser vos chances de réussite.",
                    "Innovative TCF/TEF training platform created by Dr. Jean Merlin Mfondo, renowned expert in French as a foreign language teaching. Our pedagogical approach combines academic rigor with the latest artificial intelligence technologies to provide you with optimal preparation. Benefit from ultra-realistic exam simulations, instant personalized feedback, interactive live sessions with certified trainers, and detailed progress tracking to maximize your chances of success.",
              )}
            </p>
                
                {/* Platform Benefits */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-gray-200 dark:border-gray-700">
                    <div className="h-8 w-8 rounded-lg bg-[#2ECC71]/20 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-[#2ECC71]" />
                    </div>
                    <span className="text-sm font-medium">{t("Préparation intensive", "Intensive preparation")}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-gray-200 dark:border-gray-700">
                    <div className="h-8 w-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Headphones className="h-4 w-4 text-blue-500" />
                    </div>
                    <span className="text-sm font-medium">{t("Sessions live", "Live sessions")}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-gray-200 dark:border-gray-700">
                    <div className="h-8 w-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                      <BarChart3 className="h-4 w-4 text-purple-500" />
                    </div>
                    <span className="text-sm font-medium">{t("Suivi détaillé", "Detailed tracking")}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-gray-200 dark:border-gray-700">
                    <div className="h-8 w-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <Smartphone className="h-4 w-4 text-orange-500" />
                    </div>
                    <span className="text-sm font-medium">{t("Accessible mobile (bientôt)", "Mobile accessible (soon)")}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <Link href="/connexion">
                  <Button size="lg" className="rounded-full bg-[#2ECC71] hover:bg-[#27c066] text-black font-semibold px-8 group">
                    {t("Commencer maintenant", "Start now")}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
              </Link>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                  {t("Bilingue FR/EN", "Bilingual FR/EN")}
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                  {t("Accessible mobile", "Mobile ready")}
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                  {t("Support 24/7", "24/7 support")}
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-border bg-card">
                {images.map((image, i) => (
                  <div key={image.src} className={`absolute inset-0 transition-all duration-3000 ${
                    i === idx ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={i === 0}
                      quality={85}
                    />
          </div>
                ))}
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                
                {/* Floating elements */}
                <div className="absolute top-6 left-6 bg-background/90 backdrop-blur rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-[#2ECC71] flex items-center justify-center">
                      <GraduationCap className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">1000+</div>
                      <div className="text-xs text-muted-foreground">{t("Étudiants", "Students")}</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-6 right-6 bg-background/90 backdrop-blur rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                      <Award className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">92%</div>
                      <div className="text-xs text-muted-foreground">{t("Réussite", "Success")}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-[#2ECC71]/20 blur-xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-blue-500/20 blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-gray-200 dark:border-gray-700 bg-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#2ECC71] mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Features Section */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-gray-200 dark:border-gray-700 text-sm font-medium mb-6">
            <Award className="h-4 w-4" />
            {t("Fonctionnalités", "Features")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Pourquoi choisir notre plateforme ?", "Why choose our platform?")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("Des outils modernes et une approche scientifique pour maximiser vos chances de réussite", "Modern tools and scientific approach to maximize your success")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className={`relative rounded-2xl border bg-gradient-to-br ${feature.color} p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
              <div className="mb-4">
                <div className="h-12 w-12 rounded-xl bg-background border border-gray-200 dark:border-gray-700 flex items-center justify-center text-foreground">
                  {feature.icon}
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
              </div>
            ))}
        </div>
      </section>

      {/* Platform Comparison Section */}
      <section className="border-t border-gray-200 dark:border-gray-700 bg-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 md:py-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-gray-200 dark:border-gray-700 text-sm font-medium mb-6">
              <BarChart3 className="h-4 w-4" />
              {t("Comparaison", "Comparison")}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("Notre plateforme vs. Autres solutions", "Our platform vs. Other solutions")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("Découvrez pourquoi nous sommes le choix numéro 1 pour la préparation TCF/TEF", "Discover why we are the #1 choice for TCF/TEF preparation")}
            </p>
          </div>

          {/* Enhanced Feature Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left p-4 font-semibold text-lg">
                    {t("Fonctionnalités", "Features")}
                  </th>
                  <th className="text-center p-4 font-semibold text-lg text-[#2ECC71]">
                    {t("AURA", "AURA")}
                  </th>
                  <th className="text-center p-4 font-semibold text-lg text-muted-foreground">
                    {t("Concurrents", "Competitors")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {/* Explainable AI with RAG */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Brain className="h-5 w-5 text-purple-500" />
                      <div>
                        <div className="font-medium">{t("IA Explicable avec RAG", "Explainable AI with RAG")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Feedback détaillé avec citations et exemples", "Detailed feedback with citations and examples")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>

                {/* Psychometric Adaptivity */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Target className="h-5 w-5 text-blue-500" />
                      <div>
                        <div className="font-medium">{t("Adaptativité Psychométrique", "Psychometric Adaptivity")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Cartographie CEFR avec bandes d'incertitude", "CEFR mapping with uncertainty bands")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>

                {/* Human Moderation */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-green-500" />
                      <div>
                        <div className="font-medium">{t("Modération Humaine", "Human Moderation")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Pipeline intégré avec intervention humaine", "Integrated pipeline with human intervention")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>

                {/* Tutor Marketplace */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-orange-500" />
                      <div>
                        <div className="font-medium">{t("Marché des Tuteurs", "Tutor Marketplace")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Place de marché micro-tuteurs avec triage IA", "Micro-tutor marketplace with AI triage")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>

                {/* Offline Exam Pack */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Shield className="h-5 w-5 text-red-500" />
                      <div>
                        <div className="font-medium">{t("Pack Examen Hors-ligne", "Offline Exam Pack")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Contenu téléchargeable avec vérifications d'intégrité", "Downloadable content with integrity checks")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>

                {/* Immigration Eligibility Simulator */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="h-5 w-5 text-indigo-500" />
                      <div>
                        <div className="font-medium">{t("Simulateur d'Éligibilité", "Eligibility Simulator")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Évaluation des chances d'immigration", "Immigration eligibility assessment")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>

                {/* Basic Features */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{t("Tests et Exercices", "Tests and Exercises")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Contenu pédagogique de base", "Basic educational content")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-muted-foreground mx-auto" />
                  </td>
                </tr>

                {/* Live Sessions */}
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{t("Sessions Live", "Live Sessions")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Interaction en temps réel", "Real-time interaction")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 text-[#2ECC71] mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <div className="h-6 w-6 text-red-500 mx-auto">✗</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {/* AURA Advantages */}
            <div className="relative rounded-2xl border-2 border-[#2ECC71] bg-gradient-to-br from-[#2ECC71]/5 to-[#2ECC71]/10 p-8 text-center">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2ECC71] text-white text-sm font-medium">
                  <Star className="h-4 w-4" />
                  {t("Recommandé", "Recommended")}
                </div>
              </div>
              <div className="h-16 w-16 rounded-2xl bg-[#2ECC71] flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">{t("AURA - Leader", "AURA - Leader")}</h3>
              <div className="text-3xl font-bold text-[#2ECC71] mb-2">6</div>
              <p className="text-sm text-muted-foreground mb-4">
                {t("Fonctionnalités uniques", "Unique features")}
              </p>
              <ul className="space-y-2 text-left text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2ECC71] flex-shrink-0" />
                  <span>{t("IA Explicable", "Explainable AI")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2ECC71] flex-shrink-0" />
                  <span>{t("Adaptativité", "Adaptivity")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2ECC71] flex-shrink-0" />
                  <span>{t("Modération", "Moderation")}</span>
                </li>
              </ul>
            </div>

            {/* Competitors */}
            <div className="relative rounded-2xl border border-gray-200 dark:border-gray-700 bg-card p-8 text-center">
              <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
                <Monitor className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-4">{t("Concurrents", "Competitors")}</h3>
              <div className="text-3xl font-bold text-muted-foreground mb-2">0</div>
              <p className="text-sm text-muted-foreground mb-4">
                {t("Fonctionnalités uniques", "Unique features")}
              </p>
              <ul className="space-y-2 text-left text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-4 w-4 text-red-500 flex-shrink-0">✗</div>
                  <span className="text-muted-foreground">{t("IA Basique", "Basic AI")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4 w-4 text-red-500 flex-shrink-0">✗</div>
                  <span className="text-muted-foreground">{t("Pas d'adaptativité", "No adaptivity")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4 w-4 text-red-500 flex-shrink-0">✗</div>
                  <span className="text-muted-foreground">{t("Feedback limité", "Limited feedback")}</span>
                </li>
              </ul>
            </div>

            {/* Traditional Methods */}
            <div className="relative rounded-2xl border border-gray-200 dark:border-gray-700 bg-card p-8 text-center">
              <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-4">{t("Méthodes Traditionnelles", "Traditional Methods")}</h3>
              <div className="text-3xl font-bold text-muted-foreground mb-2">0</div>
              <p className="text-sm text-muted-foreground mb-4">
                {t("Fonctionnalités uniques", "Unique features")}
              </p>
              <ul className="space-y-2 text-left text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-4 w-4 text-red-500 flex-shrink-0">✗</div>
                  <span className="text-muted-foreground">{t("Pas d'IA", "No AI")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4 w-4 text-red-500 flex-shrink-0">✗</div>
                  <span className="text-muted-foreground">{t("Pas de personnalisation", "No personalization")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4 w-4 text-red-500 flex-shrink-0">✗</div>
                  <span className="text-muted-foreground">{t("Pas de suivi", "No tracking")}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-gray-200 dark:border-gray-700 bg-muted/50">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t("Prêt à commencer votre préparation ?", "Ready to start your preparation?")}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t("Rejoignez des milliers d'étudiants qui ont déjà réussi leur TCF/TEF avec notre plateforme", "Join thousands of students who have already passed their TCF/TEF with our platform")}
            </p>
            <div className="flex justify-center">
              <Link href="/inscription">
                <Button size="lg" className="rounded-full bg-[#2ECC71] hover:bg-[#27c066] text-black font-semibold px-8">
                  {t("Créer un compte gratuit", "Create free account")}
                </Button>
              </Link>
          </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 bg-background">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-[#2ECC71] flex items-center justify-center">
                <GraduationCap className="h-3 w-3 text-white" />
              </div>
                                              <span className="font-semibold">TCF/TEF</span>
                <span className="text-muted-foreground">by TCF/TEF</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 {t("Tous droits réservés", "All rights reserved")}
            </div>
          </div>
        </div>
      </footer>
    </main>
    </RedirectIfAuthenticated>
  )
}