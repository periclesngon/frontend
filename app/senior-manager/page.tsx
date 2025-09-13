"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Plus, Shield, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function SeniorManagerDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-2">Bienvenue, Senior Manager!</h2>
          <p className="text-gray-300">
            Gérez tous les contenus de A1 à C2. Accès complet à tous les abonnements et fonctionnalités avancées.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link href="/senior-manager/content/create">
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors cursor-pointer">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-purple-400" />
                  Créer du contenu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm">Créez du contenu pour tous les niveaux A1-C2</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/senior-manager/content">
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors cursor-pointer">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  Gérer le contenu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm">Organisez et modifiez tous vos contenus</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/senior-manager/create-manager">
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors cursor-pointer">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-400" />
                  Créer Manager
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm">Créez de nouveaux managers junior et content</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/senior-manager/analytics">
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors cursor-pointer">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm">Analysez les performances et statistiques</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm font-medium">Contenus créés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400">89</div>
              <p className="text-xs text-gray-400">+12 ce mois</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm font-medium">Étudiants gérés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400">1,247</div>
              <p className="text-xs text-gray-400">+89 cette semaine</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm font-medium">Managers créés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400">8</div>
              <p className="text-xs text-gray-400">+2 ce mois</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm font-medium">Revenus générés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400">15,420 CFA</div>
              <p className="text-xs text-gray-400">+2,340 CFA ce mois</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
