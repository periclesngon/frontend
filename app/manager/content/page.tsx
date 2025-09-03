"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import {
  BookOpen,
  FileText,
  Video,
  Plus,
  Search,
  Filter,
  TrendingUp,
  Users,
  Clock,
  Star,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Shield,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ManagerContentPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState("courses")
  const [searchTerm, setSearchTerm] = useState("")

  const basePath = pathname.startsWith("/admin") ? "/admin" : "/manager"

  // Mock data for manager content
  const courses = [
    {
      id: 1,
      title: t("Grammaire française B2", "French Grammar B2"),
      description: t("Cours complet sur la grammaire française niveau B2", "Complete course on B2 French grammar"),
      level: "B2",
      students: 456,
      rating: 4.9,
      status: "published",
      createdAt: "2024-01-15",
      revenue: 342000,
      lessons: 24,
      duration: 18,
      manager: "Content Manager",
    },
    {
      id: 2,
      title: t("Conversation quotidienne A2", "Daily Conversation A2"),
      description: t("Apprenez à converser dans des situations quotidiennes", "Learn to converse in daily situations"),
      level: "A2",
      students: 328,
      rating: 4.7,
      status: "published",
      createdAt: "2024-01-10",
      revenue: 246000,
      lessons: 16,
      duration: 12,
      manager: "Junior Manager",
    },
    {
      id: 3,
      title: t("Vocabulaire professionnel C1", "Professional Vocabulary C1"),
      description: t(
        "Vocabulaire spécialisé pour le monde professionnel",
        "Specialized vocabulary for the professional world",
      ),
      level: "C1",
      students: 189,
      rating: 4.8,
      status: "draft",
      createdAt: "2024-01-20",
      revenue: 0,
      lessons: 20,
      duration: 15,
      manager: "Senior Manager",
    },
  ]

  const tests = [
    {
      id: 1,
      title: t("Évaluation grammaire B2", "B2 Grammar Assessment"),
      description: t("Test complet sur les règles grammaticales B2", "Complete test on B2 grammar rules"),
      level: "B2",
      questions: 45,
      attempts: 234,
      averageScore: 78,
      status: "published",
      createdAt: "2024-01-18",
      duration: 60,
      manager: "Content Manager",
    },
    {
      id: 2,
      title: t("Quiz vocabulaire A2", "A2 Vocabulary Quiz"),
      description: t("Quiz rapide sur le vocabulaire de base", "Quick quiz on basic vocabulary"),
      level: "A2",
      questions: 20,
      attempts: 567,
      averageScore: 85,
      status: "published",
      createdAt: "2024-01-12",
      duration: 30,
      manager: "Junior Manager",
    },
  ]

  const videos = [
    {
      id: 1,
      title: t("Introduction à la phonétique française", "Introduction to French Phonetics"),
      description: t("Les bases de la prononciation française", "Basics of French pronunciation"),
      duration: 25,
      views: 1234,
      likes: 89,
      status: "published",
      createdAt: "2024-01-16",
      thumbnail: "/placeholder.svg?height=120&width=200",
      manager: "Content Manager",
    },
    {
      id: 2,
      title: t("Les liaisons en français", "French Liaisons"),
      description: t("Comment bien faire les liaisons", "How to make proper liaisons"),
      duration: 18,
      views: 892,
      likes: 67,
      status: "published",
      createdAt: "2024-01-14",
      thumbnail: "/placeholder.svg?height=120&width=200",
      manager: "Senior Manager",
    },
  ]

  const simulations = [
    {
      id: 1,
      title: t("Simulation TCF B1", "TCF Simulation B1"),
      description: t(
        "Examen blanc TCF avec compréhension écrite, orale et expression",
        "Mock TCF exam with reading, listening and expression",
      ),
      level: "B1",
      sections: 4,
      duration: 90,
      status: "published",
      createdAt: "2024-01-22",
      manager: "Senior Manager",
    },
    {
      id: 2,
      title: t("Simulation TCF B2", "TCF Simulation B2"),
      description: t(
        "Épreuve complète avec audio et QCM + sujets d'expression",
        "Full mock with audio MCQs and expression prompts",
      ),
      level: "B2",
      sections: 5,
      duration: 120,
      status: "processing",
      createdAt: "2024-01-25",
      manager: "Content Manager",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "draft":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "processing":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("Gestion du contenu", "Content Management")}</h1>
          <p className="text-muted-foreground">
            {t(
              "Créez et gérez vos cours, tests, vidéos et simulations TCF",
              "Create and manage your courses, tests, videos and TCF simulations",
            )}
          </p>
        </div>
        <div className="flex space-x-4">
          <Button
            onClick={() => router.push(`${basePath}/content/create`)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            {t("Créer du contenu", "Create Content")}
          </Button>
          <Button
            onClick={() => router.push(`${basePath}/posts/create`)}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            {t("Créer un Post", "Create Post")}
          </Button>
        </div>
      </div>

      {/* Action Rapide Section */}
      <Card className="bg-card border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-foreground">{t("Actions rapides", "Quick Actions")}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {t("Créez rapidement du contenu avec ces raccourcis", "Quickly create content with these shortcuts")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => router.push(`${basePath}/content/upload?type=note`)}
              className="bg-teal-600 hover:bg-teal-700 text-white justify-start h-auto p-4"
            >
              <div className="flex flex-col items-start space-y-2">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span className="font-semibold">{t("Note PDF", "PDF Note")}</span>
                </div>
                <span className="text-sm text-teal-100">
                  {t("Télécharger des notes et documents", "Upload notes and documents")}
                </span>
              </div>
            </Button>

            <Button
              onClick={() => router.push(`${basePath}/content/upload?type=video`)}
              className="bg-pink-600 hover:bg-pink-700 text-white justify-start h-auto p-4"
            >
              <div className="flex flex-col items-start space-y-2">
                <div className="flex items-center space-x-2">
                  <Video className="w-5 h-5" />
                  <span className="font-semibold">{t("Contenu Vidéo", "Video Content")}</span>
                </div>
                <span className="text-sm text-pink-100">
                  {t("Télécharger des vidéos éducatives", "Upload educational videos")}
                </span>
              </div>
            </Button>

            <Button
              onClick={() => router.push(`${basePath}/content/create/test-builder?role=junior`)}
              className="bg-green-600 hover:bg-green-700 text-white justify-start h-auto p-4"
            >
              <div className="flex flex-col items-start space-y-2">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span className="font-semibold">{t("Créer un Test", "Create Test")}</span>
                </div>
                <span className="text-sm text-green-100">
                  {t("Créer des tests et évaluations", "Create tests and assessments")}
                </span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              {t("Cours publiés", "Published Courses")}
            </CardTitle>
            <BookOpen className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {courses.filter((c) => c.status === "published").length}
            </div>
            <p className="text-xs text-green-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              {courses.reduce((acc, c) => acc + c.students, 0)} {t("étudiants", "students")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">{t("Tests actifs", "Active Tests")}</CardTitle>
            <FileText className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {tests.filter((t) => t.status === "published").length}
            </div>
            <p className="text-xs text-green-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              {tests.reduce((acc, t) => acc + t.attempts, 0)} {t("tentatives", "attempts")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">{t("Vidéos", "Videos")}</CardTitle>
            <Video className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {videos.filter((v) => v.status === "published").length}
            </div>
            <p className="text-xs text-purple-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              {videos.reduce((acc, v) => acc + v.views, 0)} {t("vues", "views")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">{t("Revenus", "Revenue")}</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {(courses.reduce((acc, c) => acc + c.revenue, 0) / 1000).toFixed(0)}k CFA
            </div>
            <p className="text-xs text-yellow-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +18% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="bg-card border border-gray-200 dark:border-gray-700">
            <TabsTrigger value="courses" className="data-[state=active]:bg-muted text-foreground">
              <BookOpen className="w-4 h-4 mr-2" />
              {t("Cours", "Courses")}
            </TabsTrigger>
            <TabsTrigger value="tests" className="data-[state=active]:bg-muted text-foreground">
              <FileText className="w-4 h-4 mr-2" />
              {t("Tests", "Tests")}
            </TabsTrigger>
            <TabsTrigger value="videos" className="data-[state=active]:bg-muted text-foreground">
              <Video className="w-4 h-4 mr-2" />
              {t("Vidéos", "Videos")}
            </TabsTrigger>
            <TabsTrigger value="simulations" className="data-[state=active]:bg-muted text-foreground">
              <Shield className="w-4 h-4 mr-2" />
              {t("Simulations TCF", "TCF Simulations")}
            </TabsTrigger>
          </TabsList>

          {/* Search and Filters */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={t("Rechercher du contenu...", "Search content...")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-gray-200 dark:border-gray-700 text-foreground w-64"
              />
            </div>
            <Button variant="outline" className="border-gray-200 dark:border-gray-700 text-foreground bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              {t("Filtres", "Filters")}
            </Button>
          </div>
        </div>

        <TabsContent value="courses">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-foreground text-lg">{course.title}</CardTitle>
                      <CardDescription className="text-muted-foreground mt-1">{course.description}</CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-foreground hover:text-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-gray-200 dark:border-gray-700">
                        <DropdownMenuItem className="text-foreground hover:bg-muted">
                          <Edit className="w-4 h-4 mr-2" />
                          {t("Modifier", "Edit")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-foreground hover:bg-muted">
                          <Eye className="w-4 h-4 mr-2" />
                          {t("Voir", "View")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex space-x-2 mt-2">
                    <Badge variant="outline" className={getLevelColor(course.level)}>
                      {course.level}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(course.status)}>
                      {t(course.status, course.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Étudiants", "Students")}</span>
                      <span className="text-foreground flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        {course.students}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Note", "Rating")}</span>
                      <span className="text-yellow-400 flex items-center">
                        <Star className="w-3 h-3 mr-1" />
                        {course.rating}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Durée", "Duration")}</span>
                      <span className="text-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {course.duration}h
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Créé le", "Created")}</span>
                      <span className="text-foreground flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(course.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="simulations">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {simulations.map((sim) => (
              <Card key={sim.id} className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-foreground text-lg">{sim.title}</CardTitle>
                      <CardDescription className="text-muted-foreground mt-1">{sim.description}</CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-foreground hover:text-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-gray-200 dark:border-gray-700">
                        <DropdownMenuItem className="text-foreground hover:bg-muted">
                          <Edit className="w-4 h-4 mr-2" />
                          {t("Configurer", "Configure")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-foreground hover:bg-muted">
                          <Eye className="w-4 h-4 mr-2" />
                          {t("Voir", "View")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex space-x-2 mt-2">
                    <Badge variant="outline" className={getLevelColor(sim.level)}>
                      {sim.level}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(sim.status)}>
                      {t(sim.status, sim.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Sections", "Sections")}</span>
                      <span className="text-foreground">{sim.sections}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Durée", "Duration")}</span>
                      <span className="text-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {sim.duration} min
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Créé le", "Created")}</span>
                      <span className="text-foreground flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(sim.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tests">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tests.map((test) => (
              <Card key={test.id} className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-foreground text-lg">{test.title}</CardTitle>
                      <CardDescription className="text-muted-foreground mt-1">{test.description}</CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-foreground hover:text-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-gray-200 dark:border-gray-700">
                        <DropdownMenuItem className="text-foreground hover:bg-muted">
                          <Edit className="w-4 h-4 mr-2" />
                          {t("Modifier", "Edit")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-foreground hover:bg-muted">
                          <Eye className="w-4 h-4 mr-2" />
                          {t("Résultats", "Results")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex space-x-2 mt-2">
                    <Badge variant="outline" className={getLevelColor(test.level)}>
                      {test.level}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(test.status)}>
                      {t(test.status, test.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Questions", "Questions")}</span>
                      <span className="text-foreground">{test.questions}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Tentatives", "Attempts")}</span>
                      <span className="text-blue-400">{test.attempts}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Score moyen", "Avg Score")}</span>
                      <span className="text-green-400">{test.averageScore}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Durée", "Duration")}</span>
                      <span className="text-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {test.duration} min
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="videos">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <Card key={video.id} className="bg-card border-gray-200 dark:border-gray-700">
                <CardHeader className="p-0">
                  <div className="relative">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    <Badge variant="outline" className={`absolute top-2 right-2 ${getStatusColor(video.status)}`}>
                      {t(video.status, video.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-foreground font-semibold">{video.title}</h3>
                      <p className="text-muted-foreground text-sm">{video.description}</p>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Durée", "Duration")}</span>
                      <span className="text-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {video.duration} min
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Vues", "Views")}</span>
                      <span className="text-blue-400 flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        {video.views}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("Likes", "Likes")}</span>
                      <span className="text-red-400 flex items-center">
                        <Star className="w-3 h-3 mr-1" />
                        {video.likes}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
