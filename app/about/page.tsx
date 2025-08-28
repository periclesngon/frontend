"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, ArrowLeft, Award, Target, Lightbulb, Heart, Star, Globe, Brain, BookOpen, Zap, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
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
              <Users className="h-5 w-5 text-[#2ECC71]" />
              <h1 className="text-xl font-semibold">À propos de nous</h1>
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
              Mission éducative
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Démocratiser l'accès à <span className="text-[#2ECC71]">l'excellence</span> linguistique
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              AURA révolutionne l'apprentissage du français avec une plateforme innovante qui combine 
              expertise pédagogique, intelligence artificielle et accompagnement personnalisé pour 
              garantir votre réussite aux examens TCF et TEF.
            </p>
          </div>
                </div>
      </section>

      {/* Founder Section */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
        <Card className="border border-border hover:shadow-lg transition-all duration-300">
          <CardContent className="p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-sm font-medium mb-4">
                    <Award className="h-3 w-3" />
                    Fondateur & Directeur académique
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Dr. Jean Merlin Mfondo</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Docteur en didactique du français langue étrangère avec plus de 15 ans d'expérience 
                    dans l'enseignement et la formation. Ancien examinateur TCF/TEF, il a accompagné 
                    des milliers d'étudiants vers la réussite de leurs projets linguistiques et académiques.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Expertise reconnue</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                      <span className="text-sm">Examinateur certifié TCF/TEF</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                      <span className="text-sm">15+ ans d'enseignement FLE</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                      <span className="text-sm">Formateur de formateurs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                      <span className="text-sm">Auteur de méthodes FLE</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#2ECC71]/5 border border-[#2ECC71]/20 rounded-lg">
                  <p className="text-sm italic">
                    "Mon objectif est simple : rendre l'excellence accessible à tous. Chaque étudiant 
                    mérite d'avoir les meilleures chances de réussir ses examens et de réaliser ses rêves."
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-[#2ECC71]/20 to-blue-500/20 p-1">
                  <div className="w-full h-full rounded-xl bg-muted flex items-center justify-center">
                    <div className="text-center">
                      <div className="h-24 w-24 rounded-full bg-[#2ECC71]/20 border-2 border-[#2ECC71]/30 flex items-center justify-center mx-auto mb-4">
                        <Users className="h-12 w-12 text-[#2ECC71]" />
                      </div>
                      <p className="text-sm text-muted-foreground">Dr. Jean Merlin Mfondo</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating achievement badges */}
                <div className="absolute -top-4 -right-4 bg-background border border-border rounded-xl p-3 shadow-lg">
                  <div className="text-center">
                    <div className="text-lg font-bold text-[#2ECC71]">5000+</div>
                    <div className="text-xs text-muted-foreground">Étudiants formés</div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 bg-background border border-border rounded-xl p-3 shadow-lg">
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-500">95%</div>
                    <div className="text-xs text-muted-foreground">Taux de réussite</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
            </Card>
        </section>

      {/* Mission & Vision */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 bg-muted/30">
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-12 w-12 rounded-xl bg-[#2ECC71]/10 border border-[#2ECC71]/20 flex items-center justify-center">
                  <Target className="h-6 w-6 text-[#2ECC71]" />
                </div>
                <CardTitle className="text-2xl">Notre Mission</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Transformer l'apprentissage du français en rendant la préparation aux examens TCF et TEF 
                plus accessible, plus efficace et plus personnalisée grâce à l'intelligence artificielle 
                et à une pédagogie innovante.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#2ECC71] mt-0.5" />
                  <span className="text-sm">Démocratiser l'accès à une préparation de qualité</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#2ECC71] mt-0.5" />
                  <span className="text-sm">Personnaliser l'accompagnement de chaque apprenant</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#2ECC71] mt-0.5" />
                  <span className="text-sm">Maximiser les chances de réussite aux examens</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Lightbulb className="h-6 w-6 text-blue-500" />
                </div>
                <CardTitle className="text-2xl">Notre Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Devenir la référence mondiale en matière de préparation digitale aux examens de français, 
                en créant un écosystème d'apprentissage où technologie et humain se complètent pour 
                garantir l'excellence pédagogique.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Globe className="h-5 w-5 text-blue-500 mt-0.5" />
                  <span className="text-sm">Expansion internationale et multilingue</span>
                </div>
                <div className="flex items-start gap-2">
                  <Brain className="h-5 w-5 text-blue-500 mt-0.5" />
                  <span className="text-sm">Innovation constante en IA éducative</span>
                </div>
                <div className="flex items-start gap-2">
                  <Heart className="h-5 w-5 text-blue-500 mt-0.5" />
                  <span className="text-sm">Communauté d'apprentissage bienveillante</span>
                </div>
              </div>
            </CardContent>
          </Card>
          </div>
        </section>

      {/* Our Approach */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Notre approche pédagogique</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une méthode éprouvée qui combine rigueur académique, technologies innovantes 
            et accompagnement humain personnalisé.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border border-border hover:shadow-lg transition-all duration-300 text-center">
            <CardContent className="pt-8">
              <div className="h-16 w-16 rounded-full bg-[#2ECC71]/10 border border-[#2ECC71]/20 flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-8 w-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Contenus Expertisés</h3>
              <p className="text-muted-foreground mb-6">
                Tous nos contenus sont créés par des experts certifiés TCF/TEF et régulièrement 
                mis à jour selon les dernières évolutions des examens.
              </p>
              <div className="space-y-2">
                <Badge variant="secondary" className="mr-2">Tests officiels</Badge>
                <Badge variant="secondary" className="mr-2">Simulations réalistes</Badge>
                <Badge variant="secondary">Correction détaillée</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border hover:shadow-lg transition-all duration-300 text-center">
            <CardContent className="pt-8">
              <div className="h-16 w-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
                <Brain className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Intelligence Artificielle</h3>
              <p className="text-muted-foreground mb-6">
                Notre IA analyse vos performances en temps réel et adapte automatiquement 
                le parcours d'apprentissage à vos besoins spécifiques.
              </p>
              <div className="space-y-2">
                <Badge variant="secondary" className="mr-2">Feedback instantané</Badge>
                <Badge variant="secondary" className="mr-2">Recommandations</Badge>
                <Badge variant="secondary">Prédiction scores</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border hover:shadow-lg transition-all duration-300 text-center">
            <CardContent className="pt-8">
              <div className="h-16 w-16 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Accompagnement Humain</h3>
              <p className="text-muted-foreground mb-6">
                Des formateurs certifiés sont disponibles pour des sessions live, du coaching 
                personnalisé et un soutien continu dans votre parcours.
              </p>
              <div className="space-y-2">
                <Badge variant="secondary" className="mr-2">Sessions live</Badge>
                <Badge variant="secondary" className="mr-2">Coaching 1:1</Badge>
                <Badge variant="secondary">Support 24/7</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16 bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">AURA en chiffres</h2>
          <p className="text-muted-foreground">
            Nos résultats parlent d'eux-mêmes
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#2ECC71] mb-2">1000+</div>
            <div className="text-sm text-muted-foreground">Étudiants actifs</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-500 mb-2">92%</div>
            <div className="text-sm text-muted-foreground">Taux de réussite</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">25+</div>
            <div className="text-sm text-muted-foreground">Experts formateurs</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-500 mb-2">15+</div>
            <div className="text-sm text-muted-foreground">Pays représentés</div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-border">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Rejoignez l'aventure AURA</h2>
            <p className="text-muted-foreground mb-6">
              Faites partie de la communauté qui révolutionne l'apprentissage du français. 
              Ensemble, construisons votre réussite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inscription">
                <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black">
                  <Zap className="h-4 w-4 mr-2" />
                  Commencer gratuitement
                </Button>
              </Link>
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