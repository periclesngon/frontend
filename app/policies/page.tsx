"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Lock, Cookie, ArrowLeft, CheckCircle2, Eye, FileText } from "lucide-react"
import Link from "next/link"

export default function PoliciesPage() {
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
              <Shield className="h-5 w-5 text-[#2ECC71]" />
              <h1 className="text-xl font-semibold">Politiques de confidentialité</h1>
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
              <Shield className="h-4 w-4" />
              Sécurité et confidentialité
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Vos données sont en <span className="text-[#2ECC71]">sécurité</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nous nous engageons à protéger vos données personnelles avec la plus haute vigilance. 
              Cette politique explique en détail nos pratiques de collecte, d'utilisation et de protection 
              de vos informations.
            </p>
          </div>
          </div>
        </section>

      {/* Content Sections */}
      <section className="container mx-auto max-w-screen-2xl px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Data Collection */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#2ECC71]/10 border border-[#2ECC71]/20 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-[#2ECC71]" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">Quelles données collectons-nous ?</CardTitle>
                  <p className="text-muted-foreground">Transparence totale sur nos pratiques de collecte</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    Données d'identification
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-6">
                    <li>• Nom complet et prénom</li>
                    <li>• Adresse email</li>
                    <li>• Photo de profil (optionnelle)</li>
                    <li>• Préférences de langue</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    Données d'usage
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-6">
                    <li>• Pages consultées et temps passé</li>
                    <li>• Résultats aux tests et évaluations</li>
                    <li>• Progression dans les cours</li>
                    <li>• Actions réalisées sur la plateforme</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note importante :</strong> Nous ne stockons jamais vos informations de paiement. 
                  Toutes les transactions sont traitées par des prestataires certifiés PCI DSS.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Data Usage */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Eye className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">Comment utilisons-nous vos données ?</CardTitle>
                  <p className="text-muted-foreground">Utilisation responsable et ciblée de vos informations</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#2ECC71]">Service principal</h4>
                  <p className="text-sm text-muted-foreground">
                    Fournir l'accès aux cours, tests, simulations et toutes les fonctionnalités de la plateforme.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-500">Personnalisation</h4>
                  <p className="text-sm text-muted-foreground">
                    Adapter le contenu et les recommandations à votre niveau et vos objectifs d'apprentissage.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-500">Amélioration</h4>
                  <p className="text-sm text-muted-foreground">
                    Analyser l'usage pour améliorer nos services et développer de nouvelles fonctionnalités.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                  <Cookie className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">Cookies et stockage local</CardTitle>
                  <p className="text-muted-foreground">Technologies utilisées pour améliorer votre expérience</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#2ECC71] mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Cookies essentiels</h4>
                    <p className="text-sm text-muted-foreground">
                      Nécessaires pour l'authentification, la sécurité et le maintien de vos préférences.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#2ECC71] mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Cookies d'analyse</h4>
                    <p className="text-sm text-muted-foreground">
                      Collecte anonymisée pour comprendre l'utilisation et améliorer la plateforme.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Rights */}
          <Card className="border border-border hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-purple-500" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">Vos droits et contrôles</CardTitle>
                  <p className="text-muted-foreground">Vous gardez le contrôle total sur vos données</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    <span className="font-medium">Droit d'accès</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    <span className="font-medium">Droit de rectification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    <span className="font-medium">Droit à l'effacement</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    <span className="font-medium">Droit à la portabilité</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    <span className="font-medium">Droit d'opposition</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#2ECC71]" />
                    <span className="font-medium">Droit de limitation</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[#2ECC71]/5 border border-[#2ECC71]/20 rounded-lg">
                <p className="text-sm">
                  <strong>Contact :</strong> Pour exercer vos droits ou toute question sur la confidentialité, 
                  contactez-nous à <a href="mailto:privacy@reussir-tcf-tef.com" className="text-[#2ECC71] hover:underline">privacy@reussir-tcf-tef.com</a>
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
            <h2 className="text-2xl font-bold mb-4">Des questions sur nos pratiques ?</h2>
            <p className="text-muted-foreground mb-6">
              Notre équipe est à votre disposition pour répondre à toutes vos questions sur la confidentialité 
              et la sécurité de vos données.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#2ECC71] hover:bg-[#27c066] text-black">
                Nous contacter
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