"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, Eye, Ban, CheckCircle, TrendingUp, Users, Crown, Calendar } from "lucide-react"

export default function UsersManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLevel, setFilterLevel] = useState("all")
  const [filterSubscription, setFilterSubscription] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  // Mock user data
  const users = [
    {
      id: 1,
      name: "Aisha Kone",
      email: "aisha.kone@email.com",
      level: "B2",
      subscription: "Premium",
      status: "active",
      joinDate: "2024-01-15",
      lastActive: "2024-01-20",
      testsCompleted: 45,
      averageScore: 94,
      totalSpent: 15000,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Jean Martin",
      email: "jean.martin@email.com",
      level: "C1",
      subscription: "Pro+",
      status: "active",
      joinDate: "2023-11-20",
      lastActive: "2024-01-19",
      testsCompleted: 67,
      averageScore: 91,
      totalSpent: 22500,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Marie Dubois",
      email: "marie.dubois@email.com",
      level: "A2",
      subscription: "Gratuit",
      status: "active",
      joinDate: "2024-01-10",
      lastActive: "2024-01-18",
      testsCompleted: 23,
      averageScore: 88,
      totalSpent: 0,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Paul Traore",
      email: "paul.traore@email.com",
      level: "B1",
      subscription: "Essentiel",
      status: "suspended",
      joinDate: "2023-12-05",
      lastActive: "2024-01-15",
      testsCompleted: 34,
      averageScore: 86,
      totalSpent: 7500,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 5,
      name: "Fatou Diallo",
      email: "fatou.diallo@email.com",
      level: "A1",
      subscription: "Gratuit",
      status: "inactive",
      joinDate: "2024-01-01",
      lastActive: "2024-01-05",
      testsCompleted: 8,
      averageScore: 72,
      totalSpent: 0,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
  ]

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = filterLevel === "all" || user.level === filterLevel
    const matchesSubscription = filterSubscription === "all" || user.subscription === filterSubscription
    const matchesStatus = filterStatus === "all" || user.status === filterStatus

    return matchesSearch && matchesLevel && matchesSubscription && matchesStatus
  })

  const getSubscriptionColor = (subscription: string) => {
    switch (subscription) {
      case "Gratuit":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "Essentiel":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      case "Premium":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20"
      case "Pro+":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20"
      default:
        return "bg-muted/50 text-muted-foreground border-gray-200 dark:border-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "inactive":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "suspended":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      default:
        return "bg-muted/50 text-muted-foreground border-gray-200 dark:border-gray-700"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des Utilisateurs</h1>
          <p className="text-muted-foreground mt-1">Gérez tous les utilisateurs de la plateforme</p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="border-blue-500 text-blue-400">
            {users.length} utilisateurs totaux
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Utilisateurs Actifs</CardTitle>
            <Users className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {users.filter((u) => u.status === "active").length}
            </div>
            <p className="text-xs text-green-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% ce mois
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Abonnés Premium</CardTitle>
            <Crown className="h-4 w-4 text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {users.filter((u) => u.subscription !== "Gratuit").length}
            </div>
            <p className="text-xs text-orange-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8% ce mois
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Score Moyen</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(users.reduce((acc, u) => acc + u.averageScore, 0) / users.length)}%
            </div>
            <p className="text-xs text-blue-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +3% ce mois
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Nouveaux ce mois</CardTitle>
            <Calendar className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {users.filter((u) => new Date(u.joinDate) > new Date("2024-01-01")).length}
            </div>
            <p className="text-xs text-purple-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +25% vs mois dernier
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-card border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-foreground">Filtres et Recherche</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Rechercher par nom ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-gray-200 dark:border-gray-700 text-foreground"
                />
              </div>
            </div>
            <Select value={filterLevel} onValueChange={setFilterLevel}>
              <SelectTrigger className="w-full md:w-40 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                <SelectValue placeholder="Niveau" />
              </SelectTrigger>
              <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                <SelectItem value="all">Tous niveaux</SelectItem>
                <SelectItem value="A1">A1</SelectItem>
                <SelectItem value="A2">A2</SelectItem>
                <SelectItem value="B1">B1</SelectItem>
                <SelectItem value="B2">B2</SelectItem>
                <SelectItem value="C1">C1</SelectItem>
                <SelectItem value="C2">C2</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSubscription} onValueChange={setFilterSubscription}>
              <SelectTrigger className="w-full md:w-40 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                <SelectValue placeholder="Abonnement" />
              </SelectTrigger>
              <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="Gratuit">Gratuit</SelectItem>
                <SelectItem value="Essentiel">Essentiel</SelectItem>
                <SelectItem value="Premium">Premium</SelectItem>
                <SelectItem value="Pro+">Pro+</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-40 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="active">Actif</SelectItem>
                <SelectItem value="inactive">Inactif</SelectItem>
                <SelectItem value="suspended">Suspendu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="bg-card border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-foreground">Liste des Utilisateurs</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredUsers.length} utilisateur(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-200 dark:border-gray-700">
                  <TableHead className="text-muted-foreground">Utilisateur</TableHead>
                  <TableHead className="text-muted-foreground">Niveau</TableHead>
                  <TableHead className="text-muted-foreground">Abonnement</TableHead>
                  <TableHead className="text-muted-foreground">Statut</TableHead>
                  <TableHead className="text-muted-foreground">Tests</TableHead>
                  <TableHead className="text-muted-foreground">Score Moyen</TableHead>
                  <TableHead className="text-muted-foreground">Dépenses</TableHead>
                  <TableHead className="text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="border-gray-200 dark:border-gray-700 hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <img
                          src={user.avatar || "/placeholder.svg"}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-foreground">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-gray-200 dark:border-gray-700 text-foreground">
                        {user.level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getSubscriptionColor(user.subscription)}>
                        {user.subscription}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(user.status)}>
                        {user.status === "active" ? "Actif" : user.status === "inactive" ? "Inactif" : "Suspendu"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-foreground">{user.testsCompleted}</TableCell>
                    <TableCell className="text-foreground">{user.averageScore}%</TableCell>
                    <TableCell className="text-foreground">{user.totalSpent.toLocaleString()} CFA</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-card border-gray-200 dark:border-gray-700">
                          <DropdownMenuItem className="text-foreground hover:bg-muted">
                            <Eye className="w-4 h-4 mr-2" />
                            Voir le profil
                          </DropdownMenuItem>
                          {user.status === "active" ? (
                            <DropdownMenuItem className="text-red-400 hover:bg-muted">
                              <Ban className="w-4 h-4 mr-2" />
                              Suspendre
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem className="text-green-400 hover:bg-muted">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Activer
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
