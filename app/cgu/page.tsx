"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Shield, ArrowLeft, CheckCircle2, AlertTriangle, Scale, Users } from "lucide-react"
import Link from "next/link"

export default function TermsPage() {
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
              <FileText className="h-5 w-5 text-[#2ECC71]" />
              <h1 className="text-xl font-semibold">Conditions Générales d'Utilisation</h1>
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-sm font-medium mb-6">
              <Scale className="h-4 w-4" />
              Conditions d'utilisation
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Utilisation <span className="text-[#2ECC71]">responsable</span> de la plateforme
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ces conditions générales définissent les règles d'utilisation de la plateforme Réussir TCF/TEF. 
              Elles garantissent une expérience équitable et sécurisée pour tous nos utilisateurs.
            </p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Platform Object */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#2ECC71]/10 border border-[#2ECC71]/20 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-[#2ECC71]" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">1. Objet et champ d'application</CardTitle>
                  <p className="text-muted-foreground">Définition du service et de son utilisation</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation 
                de la plateforme d'entraînement TCF/TEF "Réussir TCF/TEF", développée par la startup AURA 
                sous la direction académique du Dr. Jean Merlin Mfondo.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    Services inclus
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Tests et simulations d'examens</li>
                    <li>• Cours et contenus pédagogiques</li>
                    <li>• Sessions live avec formateurs</li>
                    <li>• Suivi de progression personnalisé</li>
                  </ul>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    Modalités d'accès
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Inscription gratuite obligatoire</li>
                    <li>• Accès web et mobile</li>
                    <li>• Certains contenus nécessitent un abonnement</li>
                    <li>• Disponibilité 24h/24, 7j/7</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Responsibility */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">2. Compte utilisateur et responsabilités</CardTitle>
                  <p className="text-muted-foreground">Gestion de votre compte et obligations</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-[#2ECC71]">Vos responsabilités</h4>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71] mt-0.5" />
                      <span className="text-sm">Fournir des informations exactes lors de l'inscription</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71] mt-0.5" />
                      <span className="text-sm">Maintenir la confidentialité de vos identifiants</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2ECC71] mt-0.5" />
                      <span className="text-sm">Signaler toute utilisation non autorisée</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-orange-500">Nos engagements</h4>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Protection de vos données personnelles</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Sécurisation de l'accès à votre compte</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Support technique et pédagogique</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscriptions */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                  <Scale className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">3. Abonnements et paiements</CardTitle>
                  <p className="text-muted-foreground">Modalités financières et d'accès aux contenus premium</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 border border-green-500/20 bg-green-500/5 rounded-lg">
                  <h4 className="font-semibold text-green-600 mb-2">Gratuit</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Accès aux tests de base</li>
                    <li>• Contenu d'introduction</li>
                    <li>• Suivi de progression limité</li>
                  </ul>
                </div>
                <div className="p-4 border border-blue-500/20 bg-blue-500/5 rounded-lg">
                  <h4 className="font-semibold text-blue-600 mb-2">Premium</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Tous les tests et simulations</li>
                    <li>• Feedback IA personnalisé</li>
                    <li>• Sessions live illimitées</li>
                  </ul>
                </div>
                <div className="p-4 border border-purple-500/20 bg-purple-500/5 rounded-lg">
                  <h4 className="font-semibold text-purple-600 mb-2">Pro</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Coaching individuel</li>
                    <li>• Certification de niveau</li>
                    <li>• Support prioritaire</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-700 dark:text-yellow-600">Important</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Les abonnements sont renouvelés automatiquement. Vous pouvez annuler à tout moment 
                      depuis votre espace personnel. Les tarifs peuvent être modifiés avec un préavis de 30 jours.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Prohibited Conduct */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-red-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">4. Conduite interdite et sanctions</CardTitle>
                  <p className="text-muted-foreground">Règles de bon usage et conséquences des violations</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-red-600">Comportements interdits</h4>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                      <span className="text-sm">Triche ou fraude aux évaluations</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                      <span className="text-sm">Partage non autorisé de contenu</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                      <span className="text-sm">Harcèlement d'autres utilisateurs</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                      <span className="text-sm">Tentative de piratage ou d'intrusion</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-orange-600">Sanctions appliquées</h4>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Scale className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Avertissement et rappel des règles</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Scale className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Suspension temporaire du compte</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Scale className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Résiliation définitive en cas de récidive</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Scale className="h-4 w-4 text-orange-500 mt-0.5" />
                      <span className="text-sm">Signalement aux autorités si nécessaire</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <Users className="h-6 w-6 text-purple-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">5. Contact et mise à jour</CardTitle>
                  <p className="text-muted-foreground">Comment nous joindre et évolution des conditions</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-[#2ECC71]/5 border border-[#2ECC71]/20 rounded-lg">
                <h4 className="font-semibold mb-2">Nous contacter</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Pour toute question concernant ces conditions d'utilisation :
                </p>
                <div className="space-y-1 text-sm">
                  <p><strong>Email :</strong> <a href="mailto:support@reussir-tcf-tef.com" className="text-[#2ECC71] hover:underline">support@reussir-tcf-tef.com</a></p>
                  <p><strong>Support :</strong> Disponible 24h/24 via la plateforme</p>
                </div>
              </div>
              <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                <h4 className="font-semibold mb-2">Évolution des CGU</h4>
                <p className="text-sm text-muted-foreground">
                  Ces conditions peuvent être modifiées pour refléter l'évolution de nos services. 
                  Nous vous informerons des changements importants par email et notification sur la plateforme.
                </p>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Prêt à commencer votre préparation ?</h2>
            <p className="text-muted-foreground mb-6">
              En acceptant ces conditions, vous rejoignez une communauté d'apprentissage respectueuse 
              et bienveillante, dédiée à la réussite de tous.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inscription">
                <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black">
                  Créer mon compte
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