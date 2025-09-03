"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  BookOpen,
  TrendingUp,
  DollarSign,
  UserCheck,
  AlertCircle,
  Activity,
  Calendar,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
} from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function AdminDashboard() {
  const { t } = useLanguage()

  const stats = [
    {
      title: "Utilisateurs Actifs",
      value: "2,847",
      change: "+12%",
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Cours Disponibles",
      value: "156",
      change: "+3",
      icon: BookOpen,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "Revenus Mensuels",
      value: "€24,680",
      change: "+18%",
      icon: DollarSign,
      color: "text-yellow-600 dark:text-yellow-400",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
    },
    {
      title: "Taux de Réussite",
      value: "87%",
      change: "+5%",
      icon: TrendingUp,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
  ]

  const recentActivities = [
    { user: "Marie Dubois", action: "a terminé le test TCF niveau B2", time: "Il y a 5 min", status: "success" },
    { user: "Jean Martin", action: "s'est inscrit à la session live", time: "Il y a 12 min", status: "info" },
    { user: "Sophie Chen", action: "a signalé un problème technique", time: "Il y a 18 min", status: "warning" },
    { user: "Pierre Durand", action: "a obtenu la certification TEF", time: "Il y a 25 min", status: "success" },
    { user: "Emma Wilson", action: "a annulé son abonnement", time: "Il y a 32 min", status: "error" },
  ]

  const pendingApprovals = [
    { type: "Nouveau contenu", title: "Exercices de grammaire avancée", author: "Prof. Laurent", priority: "high" },
    {
      type: "Correction test",
      title: "TCF Expression écrite - Lot #247",
      author: "Équipe correction",
      priority: "medium",
    },
    { type: "Demande manager", title: "Accès section premium", author: "Sarah Dubois", priority: "low" },
  ]

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
          <p className="text-muted-foreground mt-1">Vue d'ensemble de la plateforme TCF-TEF</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant="outline"
            className="text-green-600 dark:text-green-400 border-green-600 dark:border-green-400"
          >
            <Activity className="w-3 h-3 mr-1" />
            Système opérationnel
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-card border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-green-600 dark:text-green-400 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stat.change} ce mois
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Activité Récente
            </CardTitle>
            <CardDescription className="text-muted-foreground">Dernières actions des utilisateurs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === "success"
                      ? "bg-green-500"
                      : activity.status === "warning"
                        ? "bg-yellow-500"
                        : activity.status === "error"
                          ? "bg-red-500"
                          : "bg-blue-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              En Attente d'Approbation
            </CardTitle>
            <CardDescription className="text-muted-foreground">Éléments nécessitant votre attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApprovals.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {item.type}
                    </Badge>
                    <Badge
                      variant={
                        item.priority === "high" ? "destructive" : item.priority === "medium" ? "default" : "secondary"
                      }
                      className="text-xs"
                    >
                      {item.priority === "high" ? "Urgent" : item.priority === "medium" ? "Moyen" : "Faible"}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-foreground mt-1">{item.title}</p>
                  <p className="text-xs text-muted-foreground">Par {item.author}</p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-green-600 dark:text-green-400 border-green-600 dark:border-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 bg-transparent"
                  >
                    <CheckCircle className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600 dark:text-red-400 border-red-600 dark:border-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 bg-transparent"
                  >
                    <XCircle className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-foreground">Actions Rapides</CardTitle>
          <CardDescription className="text-muted-foreground">Raccourcis vers les tâches courantes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="h-20 flex-col space-y-2 bg-blue-600 hover:bg-blue-700">
              <Plus className="w-5 h-5" />
              <span className="text-sm">Nouveau Cours</span>
            </Button>
            <Button className="h-20 flex-col space-y-2 bg-green-600 hover:bg-green-700">
              <UserCheck className="w-5 h-5" />
              <span className="text-sm">Gérer Managers</span>
            </Button>
            <Button className="h-20 flex-col space-y-2 bg-purple-600 hover:bg-purple-700">
              <BarChart3 className="w-5 h-5" />
              <span className="text-sm">Voir Statistiques</span>
            </Button>
            <Button className="h-20 flex-col space-y-2 bg-orange-600 hover:bg-orange-700">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Sessions Live</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
