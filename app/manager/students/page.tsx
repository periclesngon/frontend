"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { Search, Mail, MessageCircle, Award, TrendingUp, Users, BookOpen } from "lucide-react"

export default function StudentManagement() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLevels, setSelectedLevels] = useState<string[]>([])
  const [selectedSubscriptions, setSelectedSubscriptions] = useState<string[]>([])
  const [currentManager, setCurrentManager] = useState<string>("junior")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const roleParam = params.get("role")
    const stored = localStorage.getItem("managerRole")
    const role = (roleParam || stored || "junior").toLowerCase()
    setCurrentManager(["junior", "content", "senior"].includes(role) ? role : "junior")
  }, [])

  const students = [
    {
      id: 1,
      name: "Marie Dubois",
      email: "marie.dubois@email.com",
      level: "B2",
      subscription: "Premium",
      progress: 78,
      coursesCompleted: 12,
      testsCompleted: 45,
      lastActive: "2024-01-23",
      joinDate: "2023-08-15",
      totalSpent: 45000,
      avatar: "/placeholder.svg?height=40&width=40",
      achievements: ["Grammar Master", "Conversation Expert"],
    },
    {
      id: 2,
      name: "Jean Martin",
      email: "jean.martin@email.com",
      level: "C1",
      subscription: "Pro+",
      progress: 92,
      coursesCompleted: 18,
      testsCompleted: 67,
      lastActive: "2024-01-24",
      joinDate: "2023-06-10",
      totalSpent: 78000,
      avatar: "/placeholder.svg?height=40&width=40",
      achievements: ["Advanced Speaker", "Test Champion", "Vocabulary Expert"],
    },
    {
      id: 3,
      name: "Aïsha Kone",
      email: "aisha.kone@email.com",
      level: "A2",
      subscription: "Essential",
      progress: 65,
      coursesCompleted: 8,
      testsCompleted: 23,
      lastActive: "2024-01-22",
      joinDate: "2023-11-20",
      totalSpent: 25000,
      avatar: "/placeholder.svg?height=40&width=40",
      achievements: ["Beginner Graduate"],
    },
    {
      id: 4,
      name: "Paul Traore",
      email: "paul.traore@email.com",
      level: "B1",
      subscription: "Premium",
      progress: 84,
      coursesCompleted: 15,
      testsCompleted: 34,
      lastActive: "2024-01-24",
      joinDate: "2023-09-05",
      totalSpent: 52000,
      avatar: "/placeholder.svg?height=40&width=40",
      achievements: ["Intermediate Master", "Consistent Learner"],
    },
  ]

  const getSubscriptionColor = (subscription: string) => {
    switch (subscription) {
      case "Essential":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      case "Premium":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20"
      case "Pro+":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "A1":
      case "A2":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "B1":
      case "B2":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      case "C1":
      case "C2":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const getAvailableLevels = (role: string) => {
    switch (role) {
      case "junior":
        return ["A1", "A2", "B1"]
      case "content":
      case "senior":
        return ["A1", "A2", "B1", "B2", "C1", "C2"]
      default:
        return ["A1", "A2", "B1"]
    }
  }

  const getAvailableSubscriptions = (role: string) => {
    switch (role) {
      case "junior":
        return ["Free", "Essential"]
      case "content":
      case "senior":
        return ["Free", "Essential", "Premium", "Pro+"]
      default:
        return ["Free", "Essential"]
    }
  }

  const toggleLevelSelection = (level: string) => {
    setSelectedLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]))
  }

  const toggleSubscriptionSelection = (subscription: string) => {
    setSelectedSubscriptions((prev) =>
      prev.includes(subscription) ? prev.filter((s) => s !== subscription) : [...prev, subscription],
    )
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(student.level)
    const matchesSubscription =
      selectedSubscriptions.length === 0 || selectedSubscriptions.includes(student.subscription)
    return matchesSearch && matchesLevel && matchesSubscription
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("Gestion des étudiants", "Student Management")}</h1>
          <p className="text-muted-foreground">
            {t("Suivez et gérez vos étudiants", "Track and manage your students")}
          </p>
        </div>
        <div className="flex space-x-3">
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => {
              const url = new URL("/manager/messages/bulk", window.location.origin)
              url.searchParams.set("role", currentManager)
              window.location.href = url.toString()
            }}
          >
            <Mail className="w-4 h-4 mr-2" />
            {t("Message groupé", "Bulk Message")}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Étudiants totaux", "Total Students")}
            </CardTitle>
            <Users className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{students.length}</div>
            <p className="text-xs text-blue-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Progression moyenne", "Average Progress")}
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length)}%
            </div>
            <p className="text-xs text-green-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +5% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Cours complétés", "Courses Completed")}
            </CardTitle>
            <BookOpen className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {students.reduce((acc, s) => acc + s.coursesCompleted, 0)}
            </div>
            <p className="text-xs text-purple-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +23 {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Revenus étudiants", "Student Revenue")}
            </CardTitle>
            <Award className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {(students.reduce((acc, s) => acc + s.totalSpent, 0) / 1000).toFixed(0)}k CFA
            </div>
            <p className="text-xs text-yellow-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +18% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Search and Filters */}
      <Card className="bg-card border-gray-200 dark:border-gray-700">
        <CardContent className="p-6 space-y-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={t("Rechercher un étudiant...", "Search student...")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-gray-200 dark:border-gray-700 text-foreground"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {t("Filtrer par niveaux", "Filter by Levels")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {getAvailableLevels(currentManager).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => toggleLevelSelection(level)}
                    className={`p-2 rounded-md border text-sm font-medium transition-colors ${
                      selectedLevels.includes(level)
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-card border-gray-200 dark:border-gray-700 text-foreground hover:bg-muted"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {t("Filtrer par abonnements", "Filter by Subscriptions")}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {getAvailableSubscriptions(currentManager).map((subscription) => (
                  <button
                    key={subscription}
                    type="button"
                    onClick={() => toggleSubscriptionSelection(subscription)}
                    className={`p-2 rounded-md border text-sm font-medium transition-colors ${
                      selectedSubscriptions.includes(subscription)
                        ? "bg-green-600 border-green-500 text-white"
                        : "bg-card border-gray-200 dark:border-gray-700 text-foreground hover:bg-muted"
                    }`}
                  >
                    {subscription}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {(selectedLevels.length > 0 || selectedSubscriptions.length > 0) && (
            <div className="flex flex-wrap gap-2">
              {selectedLevels.map((level) => (
                <Badge key={level} className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                  {level}
                </Badge>
              ))}
              {selectedSubscriptions.map((subscription) => (
                <Badge key={subscription} className="bg-green-500/10 text-green-400 border-green-500/20">
                  {subscription}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Students List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={student.avatar || "/placeholder.svg"}
                    alt={student.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h3 className="text-foreground font-semibold">{student.name}</h3>
                    <p className="text-muted-foreground text-sm">{student.email}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={`text-xs ${getLevelColor(student.level)}`}>{student.level}</Badge>
                      <Badge className={`text-xs ${getSubscriptionColor(student.subscription)}`}>
                        {student.subscription}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-8">
                  <div className="text-center">
                    <div className="text-foreground font-semibold">{student.progress}%</div>
                    <div className="text-muted-foreground text-xs">{t("Progression", "Progress")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-foreground font-semibold">{student.coursesCompleted}</div>
                    <div className="text-muted-foreground text-xs">{t("Cours", "Courses")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-foreground font-semibold">{student.testsCompleted}</div>
                    <div className="text-muted-foreground text-xs">{t("Tests", "Tests")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-green-400 font-semibold">{(student.totalSpent / 1000).toFixed(0)}k</div>
                    <div className="text-muted-foreground text-xs">CFA</div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    {t("Message", "Message")}
                  </Button>
                  <Button size="sm" variant="outline" className="border-gray-200 dark:border-gray-700 text-foreground bg-transparent">
                    {t("Profil", "Profile")}
                  </Button>
                </div>
              </div>

              {student.achievements.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-yellow-400" />
                    <span className="text-muted-foreground text-sm">{t("Réalisations", "Achievements")}:</span>
                    <div className="flex space-x-2">
                      {student.achievements.map((achievement, index) => (
                        <Badge key={index} className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20 text-xs">
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
