"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, FileText, Star, User, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export const dynamic = "force-dynamic"

export default function JuniorManagerDashboard() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleLogout = () => {
    router.push("/manager")
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Manager Junior</h1>
              <p className="text-sm text-muted-foreground">Tableau de bord - Niveaux A1-B1</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              Junior Manager
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Bienvenue, Manager Junior!</h2>
            <p className="text-muted-foreground">
              Gérez vos contenus pour les niveaux A1 à B1. Vous avez accès aux abonnements Gratuit et Essentiel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/manager/content/create">
              <Card className="bg-card border-gray-200 dark:border-gray-700 hover:border-green-500/50 transition-colors cursor-pointer">
                <CardHeader className="pb-3">
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-green-400" />
                    Créer du contenu
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Créez des cours, tests et corrections pour A1-B1</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/manager/content">
              <Card className="bg-card border-gray-200 dark:border-gray-700 hover:border-green-500/50 transition-colors cursor-pointer">
                <CardHeader className="pb-3">
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-400" />
                    Gérer le contenu
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Organisez et modifiez vos contenus existants</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/manager/feed">
              <Card className="bg-card border-gray-200 dark:border-gray-700 hover:border-green-500/50 transition-colors cursor-pointer">
                <CardHeader className="pb-3">
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-400" />
                    Mon Feed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Consultez vos publications et interactions</p>
                </CardContent>
              </Card>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-card border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground text-sm font-medium">Contenus créés</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400">24</div>
                <p className="text-xs text-muted-foreground">+3 ce mois</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground text-sm font-medium">Étudiants actifs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400">156</div>
                <p className="text-xs text-muted-foreground">+12 cette semaine</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground text-sm font-medium">Note moyenne</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400 flex items-center gap-1">
                  4.8 <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs text-muted-foreground">Excellent travail!</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground text-sm font-medium">Temps actif</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400">32h</div>
                <p className="text-xs text-muted-foreground">Cette semaine</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
