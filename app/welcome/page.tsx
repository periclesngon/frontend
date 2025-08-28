"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useLang } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Globe, Star, Shield, Info, Briefcase, Sun, Moon, ArrowRight, Users, Award, BookOpen, Brain, Play, CheckCircle2, Zap, Target, TrendingUp } from "lucide-react"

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

  // Enhanced image carousel with better transitions
  const images = [
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523246191871-5f2e9c1e44bb?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1400&auto=format&fit=crop",
  ]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), 6000)
    return () => clearInterval(id)
  }, [])

  const features = [
    {
      icon: <Target className="h-6 w-6" />,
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
      icon: <Users className="h-6 w-6" />,
      title: t("Sessions live", "Live sessions"),
      description: t("Ateliers interactifs avec experts certifiés", "Interactive workshops with certified experts"),
      color: "from-green-500/10 to-green-600/10 border-green-500/20"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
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
    <main className="min-h-screen bg-background text-foreground">
      {/* Enhanced Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#2ECC71] to-[#27c066] flex items-center justify-center">
                <Star className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-xl cursor-default">
                TCF•TEF
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            <Link href="/policies" className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm hover:bg-accent transition-colors">
              <Shield className="h-4 w-4" /> {t("Politiques", "Policies")}
            </Link>
            <Link href="/cgu" className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm hover:bg-accent transition-colors">
              <Info className="h-4 w-4" /> {t("CGU", "Terms")}
            </Link>
            <Link href="/careers" className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm hover:bg-accent transition-colors">
              <Briefcase className="h-4 w-4" /> {t("Carrières", "Careers")}
            </Link>
            <Link href="/about" className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm hover:bg-accent transition-colors">
              <Info className="h-4 w-4" /> {t("À propos", "About")}
            </Link>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              aria-label="Language"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm border border-border hover:bg-accent transition-colors"
              onClick={() => setLang?.(lang === "fr" ? "en" : "fr")}
            >
              <Globe className="h-4 w-4" /> {lang.toUpperCase()}
            </button>
            <button
              aria-label={`Switch theme (current: ${theme})`}
              onClick={cycleTheme}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border hover:bg-accent transition-colors"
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
                  {t("Préparez votre", "Prepare your")}
                  <span className="block text-[#2ECC71]">TCF/TEF</span>
                  {t("avec assurance", "with confidence")}
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                  {t(
                    "Plateforme d'entraînement TCF/TEF innovante créée par Dr. Jean Merlin Mfondo, expert reconnu en didactique du français langue étrangère. Notre approche pédagogique combine la rigueur académique avec les dernières technologies d'intelligence artificielle pour vous offrir une préparation optimale. Bénéficiez de simulations d'examens ultra-réalistes, d'un feedback personnalisé instantané, de sessions live interactives avec des formateurs certifiés, et d'un suivi détaillé de vos progrès pour maximiser vos chances de réussite.",
                    "Innovative TCF/TEF training platform created by Dr. Jean Merlin Mfondo, renowned expert in French as a foreign language teaching. Our pedagogical approach combines academic rigor with the latest artificial intelligence technologies to provide you with optimal preparation. Benefit from ultra-realistic exam simulations, instant personalized feedback, interactive live sessions with certified trainers, and detailed progress tracking to maximize your chances of success.",
                  )}
                </p>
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
                {images.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt="Platform showcase"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-3000 ${
                      i === idx ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                  />
                ))}
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                
                {/* Floating elements */}
                <div className="absolute top-6 left-6 bg-background/90 backdrop-blur rounded-xl p-4 shadow-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-[#2ECC71] flex items-center justify-center">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">1000+</div>
                      <div className="text-xs text-muted-foreground">{t("Étudiants", "Students")}</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-6 right-6 bg-background/90 backdrop-blur rounded-xl p-4 shadow-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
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
      <section className="border-t border-border bg-muted/30">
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border text-sm font-medium mb-6">
            <Zap className="h-4 w-4" />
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
                <div className="h-12 w-12 rounded-xl bg-background border border-border flex items-center justify-center text-foreground">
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

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/50">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t("Prêt à commencer votre préparation ?", "Ready to start your preparation?")}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t("Rejoignez des milliers d'étudiants qui ont déjà réussi leur TCF/TEF avec notre plateforme", "Join thousands of students who have already passed their TCF/TEF with our platform")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inscription">
                <Button size="lg" className="rounded-full bg-[#2ECC71] hover:bg-[#27c066] text-black font-semibold px-8">
                  {t("Créer un compte gratuit", "Create free account")}
                </Button>
              </Link>
              <Link href="/tests">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  {t("Explorer les tests", "Explore tests")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-[#2ECC71] flex items-center justify-center">
                <Star className="h-3 w-3 text-white" />
              </div>
              <span className="font-semibold">TCF•TEF</span>
              <span className="text-muted-foreground">by AURA</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 {t("Tous droits réservés", "All rights reserved")}
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}