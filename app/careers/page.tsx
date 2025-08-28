"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Users, ArrowLeft, MapPin, Clock, DollarSign, GraduationCap, Heart, Zap, Target, Star, Send } from "lucide-react"
import Link from "next/link"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/welcome">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-[#2ECC71]" />
              <h1 className="text-xl font-semibold">Carrières chez AURA</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
        <div 
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        
        <div className="container relative mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2ECC71]/10 border border-[#2ECC71]/20 text-[#2ECC71] text-sm font-medium mb-6">
              <Star className="h-4 w-4" />
              Startup en pleine croissance
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Rejoignez notre <span className="text-[#2ECC71]">aventure</span> EdTech
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Nous recherchons des talents passionnés pour révolutionner l'apprentissage du français 
              avec l'intelligence artificielle. Construisons ensemble l'avenir de l'éducation linguistique.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black">
                <Send className="h-4 w-4 mr-2" />
                Voir nos offres
              </Button>
              <Button variant="outline">
                <Users className="h-4 w-4 mr-2" />
                Notre équipe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Nos valeurs</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Chez AURA, nous créons un environnement où l'innovation, la passion pour l'éducation 
            et l'excellence technique se rencontrent.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border border-border hover:shadow-lg transition-all duration-300 text-center">
            <CardContent className="pt-8">
              <div className="h-16 w-16 rounded-full bg-[#2ECC71]/10 border border-[#2ECC71]/20 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Passion éducative</h3>
              <p className="text-muted-foreground">
                Nous croyons au pouvoir transformateur de l'éducation et mettons notre cœur 
                dans chaque fonctionnalité que nous développons.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border hover:shadow-lg transition-all duration-300 text-center">
            <CardContent className="pt-8">
              <div className="h-16 w-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation continue</h3>
              <p className="text-muted-foreground">
                Nous repoussons les limites de la technologie pour créer des expériences 
                d'apprentissage uniques et personnalisées.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border hover:shadow-lg transition-all duration-300 text-center">
            <CardContent className="pt-8">
              <div className="h-16 w-16 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence produit</h3>
              <p className="text-muted-foreground">
                Chaque détail compte. Nous visons la perfection dans l'expérience utilisateur 
                et la qualité de nos contenus pédagogiques.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Open Positions */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Postes ouverts</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos opportunités actuelles et rejoignez une équipe dynamique et bienveillante.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Frontend Developer */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <GraduationCap className="h-5 w-5 text-blue-500" />
                    </div>
                    Développeur Frontend React/Next.js
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Next.js</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Tailwind CSS</Badge>
                  </div>
                </div>
                <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black shrink-0">
                  Postuler
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Remote / Paris
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  CDI - Temps plein
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  45-65k€ selon expérience
                </div>
              </div>
              <p className="text-muted-foreground">
                Rejoignez notre équipe pour développer l'interface utilisateur de notre plateforme d'apprentissage. 
                Vous travaillerez sur des fonctionnalités innovantes d'IA et créerez des expériences utilisateur exceptionnelles.
              </p>
            </CardContent>
          </Card>

          {/* Backend Developer */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-purple-500" />
                    </div>
                    Développeur Backend Node.js/Python
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Node.js</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">PostgreSQL</Badge>
                    <Badge variant="secondary">Docker</Badge>
                  </div>
                </div>
                <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black shrink-0">
                  Postuler
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Remote / Paris
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  CDI - Temps plein
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  50-70k€ selon expérience
                </div>
              </div>
              <p className="text-muted-foreground">
                Concevez et maintenez l'architecture backend de notre plateforme. Vous intégrerez des APIs d'IA, 
                optimiserez les performances et assurerez la scalabilité de nos services.
              </p>
            </CardContent>
          </Card>

          {/* UX/UI Designer */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                      <Target className="h-5 w-5 text-orange-500" />
                    </div>
                    Designer UX/UI Senior
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Figma</Badge>
                    <Badge variant="secondary">Design System</Badge>
                    <Badge variant="secondary">User Research</Badge>
                    <Badge variant="secondary">Prototyping</Badge>
                  </div>
                </div>
                <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black shrink-0">
                  Postuler
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Remote / Paris
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  CDI - Temps plein
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  45-60k€ selon expérience
                </div>
              </div>
              <p className="text-muted-foreground">
                Créez des expériences utilisateur intuitives et engageantes pour notre plateforme d'apprentissage. 
                Vous travaillerez en étroite collaboration avec les équipes produit et développement.
              </p>
            </CardContent>
          </Card>

          {/* Content Creator */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                      <Heart className="h-5 w-5 text-green-500" />
                    </div>
                    Créateur de Contenu Pédagogique
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">FLE</Badge>
                    <Badge variant="secondary">TCF/TEF</Badge>
                    <Badge variant="secondary">Pédagogie</Badge>
                    <Badge variant="secondary">Linguistique</Badge>
                  </div>
                </div>
                <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black shrink-0">
                  Postuler
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Remote / Paris
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Freelance / CDI
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  À négocier
                </div>
              </div>
              <p className="text-muted-foreground">
                Développez des contenus pédagogiques innovants pour les examens TCF/TEF. 
                Expertise en français langue étrangère et expérience des certifications requises.
              </p>
              </CardContent>
            </Card>
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Pourquoi nous rejoindre ?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nous offrons bien plus qu'un emploi : une opportunité de croissance dans un environnement stimulant.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="h-12 w-12 rounded-xl bg-[#2ECC71]/10 border border-[#2ECC71]/20 flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-[#2ECC71]" />
            </div>
            <h3 className="font-semibold mb-2">Innovation continue</h3>
            <p className="text-sm text-muted-foreground">Technologies de pointe et projets passionnants</p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-blue-500" />
            </div>
            <h3 className="font-semibold mb-2">Équipe bienveillante</h3>
            <p className="text-sm text-muted-foreground">Culture collaborative et environnement de confiance</p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="h-6 w-6 text-orange-500" />
            </div>
            <h3 className="font-semibold mb-2">Formation continue</h3>
            <p className="text-sm text-muted-foreground">Budget formation et temps dédié à l'apprentissage</p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-6 w-6 text-purple-500" />
            </div>
            <h3 className="font-semibold mb-2">Équilibre vie pro/perso</h3>
            <p className="text-sm text-muted-foreground">Télétravail flexible et horaires adaptés</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Prêt à nous rejoindre ?</h2>
            <p className="text-muted-foreground mb-6">
              Même si vous ne trouvez pas de poste correspondant exactement à votre profil, 
              n'hésitez pas à nous envoyer une candidature spontanée.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black">
                <Send className="h-4 w-4 mr-2" />
                Candidature spontanée
              </Button>
              <Link href="/welcome">
                <Button variant="outline">
                  Retour à l'accueil
                </Button>
              </Link>
            </div>
          </div>
        </div>
        </section>
    </div>
  )
}