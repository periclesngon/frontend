"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"
import {
  Rss,
  Plus,
  Search,
  FileText,
  Video,
  ImageIcon,
  File,
  Edit,
  Trash2,
  Eye,
  Share2,
  BarChart3,
  Users,
  Star,
  Crown,
  BookOpen,
  User,
  TrendingUp,
  Heart,
  MessageCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface FeedItem {
  id: string
  title: string
  type: string
  level: string
  subscription: string
  category: string
  uploadDate: string
  status: "published" | "draft" | "archived"
  views: number
  completions: number
  rating: number
  likes: number
  comments: number
  description: string
  thumbnail?: string
  contentType: "course" | "test" | "video" | "document" | "simulation"
}

interface ManagerRole {
  role: "junior" | "content" | "senior"
  name: string
  permissions: {
    createCourses: boolean
    createTests: boolean
  }
}

export default function ManagerFeedPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [currentManager, setCurrentManager] = useState<ManagerRole | null>(null)
  const [feedItems, setFeedItems] = useState<FeedItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterLevel, setFilterLevel] = useState("all")
  const [filterSubscription, setFilterSubscription] = useState("all")
  const [filterContentType, setFilterContentType] = useState("all")
  const [sortBy, setSortBy] = useState("recent")

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const roleParam = urlParams.get("role") || localStorage.getItem("managerRole") || "content"

    const mockManagers = {
      junior: {
        role: "junior" as const,
        name: "Marie Dubois",
        permissions: {
          createCourses: true,
          createTests: false,
        },
      },
      content: {
        role: "content" as const,
        name: "Julien Martin",
        permissions: {
          createCourses: true,
          createTests: true,
        },
      },
      senior: {
        role: "senior" as const,
        name: "Aïcha Benali",
        permissions: {
          createCourses: true,
          createTests: true,
        },
      },
    }

    setCurrentManager(mockManagers[roleParam as keyof typeof mockManagers] || mockManagers.content)

    // Load feed items from localStorage or create mock data
    const existingHistory = JSON.parse(localStorage.getItem("contentHistory") || "[]")
    const mockFeedItems: FeedItem[] = [
      {
        id: "1",
        title: "Grammaire française avancée - Les temps du passé",
        type: "application/pdf",
        level: "B2",
        subscription: "Premium",
        category: "Grammaire",
        uploadDate: "2024-01-15T10:30:00Z",
        status: "published",
        views: 245,
        completions: 89,
        rating: 4.7,
        likes: 34,
        comments: 12,
        description: "Un cours complet sur l'utilisation des temps du passé en français avec exercices pratiques.",
        contentType: "course",
      },
      {
        id: "2",
        title: "Test de compréhension orale - Niveau B1",
        type: "audio/mp3",
        level: "B1",
        subscription: "Essentiel",
        category: "Compréhension orale",
        uploadDate: "2024-01-12T14:20:00Z",
        status: "published",
        views: 156,
        completions: 67,
        rating: 4.3,
        likes: 23,
        comments: 8,
        description: "Test d'évaluation de la compréhension orale avec dialogues authentiques.",
        contentType: "test",
      },
      {
        id: "3",
        title: "Vocabulaire du quotidien - Vidéo interactive",
        type: "video/mp4",
        level: "A2",
        subscription: "Gratuit",
        category: "Vocabulaire",
        uploadDate: "2024-01-10T09:15:00Z",
        status: "published",
        views: 412,
        completions: 198,
        rating: 4.9,
        likes: 67,
        comments: 25,
        description: "Apprenez le vocabulaire essentiel du quotidien avec des situations réelles.",
        contentType: "video",
      },
    ]

    const combinedItems = [
      ...mockFeedItems,
      ...existingHistory.map((item: any) => ({
        ...item,
        likes: Math.floor(Math.random() * 50) + 5,
        comments: Math.floor(Math.random() * 20) + 2,
        description: `Description générée automatiquement pour ${item.title}`,
        contentType: item.contentType || "course",
      })),
    ]

    setFeedItems(combinedItems)
  }, [])

  const getRoleInfo = (role: string) => {
    switch (role) {
      case "senior":
        return {
          label: t("Senior Manager", "Senior Manager"),
          icon: Crown,
          color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        }
      case "content":
        return {
          label: t("Content Manager", "Content Manager"),
          icon: BookOpen,
          color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        }
      case "junior":
        return {
          label: t("Junior Manager", "Junior Manager"),
          icon: User,
          color: "bg-green-500/10 text-green-400 border-green-500/20",
        }
      default:
        return {
          label: t("Manager", "Manager"),
          icon: User,
          color: "bg-gray-500/10 text-gray-400 border-gray-500/20",
        }
    }
  }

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
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const getFileIcon = (type: string) => {
    if (type.startsWith("video/")) return Video
    if (type.startsWith("image/")) return ImageIcon
    return File
  }

  const getContentTypeIcon = (contentType: string) => {
    switch (contentType) {
      case "video":
        return Video
      case "test":
        return FileText
      case "course":
        return BookOpen
      default:
        return File
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "draft":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "archived":
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const filteredAndSortedItems = feedItems
    .filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesLevel = filterLevel === "all" || item.level === filterLevel
      const matchesSubscription = filterSubscription === "all" || item.subscription === filterSubscription
      const matchesContentType = filterContentType === "all" || item.contentType === filterContentType

      return matchesSearch && matchesLevel && matchesSubscription && matchesContentType
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
        case "popular":
          return b.views - a.views
        case "rating":
          return b.rating - a.rating
        case "engagement":
          return b.likes + b.comments - (a.likes + a.comments)
        default:
          return 0
      }
    })

  const handleEditItem = (itemId: string) => {
    router.push(`/manager/content/edit/${itemId}`)
  }

  const handleDeleteItem = (itemId: string) => {
    const updatedItems = feedItems.filter((item) => item.id !== itemId)
    setFeedItems(updatedItems)

    // Update localStorage
    const historyItems = updatedItems.filter((item) => !["1", "2", "3"].includes(item.id))
    localStorage.setItem("contentHistory", JSON.stringify(historyItems))
  }

  const handleCreateNew = () => {
    router.push("/manager/content/create")
  }

  const getTotalStats = () => {
    return {
      totalContent: feedItems.length,
      totalViews: feedItems.reduce((acc, item) => acc + item.views, 0),
      totalLikes: feedItems.reduce((acc, item) => acc + item.likes, 0),
      averageRating:
        feedItems.length > 0
          ? Math.round((feedItems.reduce((acc, item) => acc + item.rating, 0) / feedItems.length) * 10) / 10
          : 0,
    }
  }

  if (!currentManager) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    )
  }

  if (!currentManager.permissions.createCourses && !currentManager.permissions.createTests) {
    const roleInfo = getRoleInfo(currentManager.role)
    const RoleIcon = roleInfo.icon

    return (
      <div className="min-h-screen p-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-500/10 rounded-full flex items-center justify-center">
                <Rss className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2 text-foreground">{t("Accès restreint", "Access Restricted")}</h2>
              <p className="text-muted-foreground mb-4">
                {t(
                  "Votre rôle ne vous permet pas d'accéder au feed personnel.",
                  "Your role does not allow access to personal feed.",
                )}
              </p>
              <Badge variant="outline" className={cn("text-sm", roleInfo.color)}>
                <RoleIcon className="w-4 h-4 mr-2" />
                {roleInfo.label}
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const roleInfo = getRoleInfo(currentManager.role)
  const RoleIcon = roleInfo.icon
  const stats = getTotalStats()

  return (
    <div className="min-h-screen p-6 bg-background">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Rss className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{t("Mon Feed", "My Feed")}</h1>
              <p className="text-foreground mt-1">
                {t("Votre espace personnel de contenu créé", "Your personal content creation space")} -{" "}
                {currentManager?.name}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className={cn("text-sm", roleInfo.color)}>
              <RoleIcon className="w-4 h-4 mr-2" />
              {roleInfo.label}
            </Badge>
            <Button onClick={handleCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              {t("Créer du contenu", "Create Content")}
            </Button>
            <Button
              onClick={() => router.push("/manager/posts")}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Eye className="w-4 h-4 mr-2" />
              {t("Voir mes Posts", "View Posts")}
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalContent}</p>
                  <p className="text-sm text-foreground">{t("Contenus créés", "Content Created")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalViews.toLocaleString()}</p>
                  <p className="text-sm text-foreground">{t("Vues totales", "Total Views")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalLikes}</p>
                  <p className="text-sm text-foreground">{t("J'aime totaux", "Total Likes")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.averageRating}</p>
                  <p className="text-sm text-foreground">{t("Note moyenne", "Average Rating")}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder={t("Rechercher dans votre contenu...", "Search your content...")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-input border-gray-200 dark:border-gray-700 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                    <SelectItem value="recent" className="text-foreground hover:bg-muted">
                      {t("Plus récent", "Most Recent")}
                    </SelectItem>
                    <SelectItem value="popular" className="text-foreground hover:bg-muted">
                      {t("Plus populaire", "Most Popular")}
                    </SelectItem>
                    <SelectItem value="rating" className="text-foreground hover:bg-muted">
                      {t("Mieux noté", "Highest Rated")}
                    </SelectItem>
                    <SelectItem value="engagement" className="text-foreground hover:bg-muted">
                      {t("Plus d'engagement", "Most Engagement")}
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterLevel} onValueChange={setFilterLevel}>
                  <SelectTrigger className="w-32 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                    <SelectItem value="all" className="text-foreground hover:bg-muted">
                      {t("Tous niveaux", "All Levels")}
                    </SelectItem>
                    <SelectItem value="A1" className="text-foreground hover:bg-muted">
                      A1
                    </SelectItem>
                    <SelectItem value="A2" className="text-foreground hover:bg-muted">
                      A2
                    </SelectItem>
                    <SelectItem value="B1" className="text-foreground hover:bg-muted">
                      B1
                    </SelectItem>
                    <SelectItem value="B2" className="text-foreground hover:bg-muted">
                      B2
                    </SelectItem>
                    <SelectItem value="C1" className="text-foreground hover:bg-muted">
                      C1
                    </SelectItem>
                    <SelectItem value="C2" className="text-foreground hover:bg-muted">
                      C2
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterSubscription} onValueChange={setFilterSubscription}>
                  <SelectTrigger className="w-36 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                    <SelectItem value="all" className="text-foreground hover:bg-muted">
                      {t("Tous plans", "All Plans")}
                    </SelectItem>
                    <SelectItem value="Gratuit" className="text-foreground hover:bg-muted">
                      Gratuit
                    </SelectItem>
                    <SelectItem value="Essentiel" className="text-foreground hover:bg-muted">
                      Essentiel
                    </SelectItem>
                    <SelectItem value="Premium" className="text-foreground hover:bg-muted">
                      Premium
                    </SelectItem>
                    <SelectItem value="Pro+" className="text-foreground hover:bg-muted">
                      Pro+
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterContentType} onValueChange={setFilterContentType}>
                  <SelectTrigger className="w-32 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                    <SelectItem value="all" className="text-foreground hover:bg-muted">
                      {t("Tous types", "All Types")}
                    </SelectItem>
                    <SelectItem value="course" className="text-foreground hover:bg-muted">
                      {t("Cours", "Course")}
                    </SelectItem>
                    <SelectItem value="test" className="text-foreground hover:bg-muted">
                      {t("Test", "Test")}
                    </SelectItem>
                    <SelectItem value="video" className="text-foreground hover:bg-muted">
                      {t("Vidéo", "Video")}
                    </SelectItem>
                    <SelectItem value="document" className="text-foreground hover:bg-muted">
                      {t("Document", "Document")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feed Items */}
        <div className="space-y-4">
          {filteredAndSortedItems.length === 0 ? (
            <Card className="bg-card border-gray-200 dark:border-gray-700">
              <CardContent className="p-12 text-center">
                <Rss className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {t("Aucun contenu trouvé", "No Content Found")}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t(
                    "Commencez à créer du contenu pour voir votre feed personnel",
                    "Start creating content to see your personal feed",
                  )}
                </p>
                <Button onClick={handleCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  {t("Créer votre premier contenu", "Create Your First Content")}
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredAndSortedItems.map((item) => {
              const ContentIcon = getContentTypeIcon(item.contentType)
              const FileIcon = getFileIcon(item.type)

              return (
                <Card
                  key={item.id}
                  className="bg-card border-gray-200 dark:border-gray-700 hover:border-muted-foreground/20 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <ContentIcon className="w-8 h-8 text-muted-foreground" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">{item.title}</h3>
                            <p className="text-sm text-foreground mb-3 line-clamp-2">{item.description}</p>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditItem(item.id)}
                              className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/20"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteItem(item.id)}
                              className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 mb-4">
                          <Badge variant="outline" className="text-xs text-foreground">
                            {item.level}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={cn("text-xs text-foreground", getSubscriptionColor(item.subscription))}
                          >
                            {item.subscription}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={cn("text-xs text-foreground", getStatusColor(item.status))}
                          >
                            {item.status === "published"
                              ? t("Publié", "Published")
                              : item.status === "draft"
                                ? t("Brouillon", "Draft")
                                : t("Archivé", "Archived")}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.uploadDate).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Eye className="w-4 h-4" />
                              <span>{item.views}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Heart className="w-4 h-4" />
                              <span>{item.likes}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="w-4 h-4" />
                              <span>{item.comments}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span>{item.rating}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <TrendingUp className="w-4 h-4" />
                              <span>
                                {item.completions} {t("complétions", "completions")}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-200 dark:border-gray-700 bg-transparent text-foreground"
                            >
                              <BarChart3 className="w-4 h-4 mr-2" />
                              {t("Stats", "Stats")}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-200 dark:border-gray-700 bg-transparent text-foreground"
                            >
                              <Share2 className="w-4 h-4 mr-2" />
                              {t("Partager", "Share")}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>

        {/* Quick Actions */}
        {filteredAndSortedItems.length > 0 && (
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">{t("Actions rapides", "Quick Actions")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button onClick={handleCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white justify-start">
                  <Plus className="w-4 h-4 mr-2" />
                  {t("Créer nouveau contenu", "Create New Content")}
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-200 dark:border-gray-700 bg-transparent justify-start text-foreground hover:bg-muted"
                  onClick={() => router.push("/manager/analytics/stats")}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {t("Voir toutes les stats", "View All Stats")}
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-200 dark:border-gray-700 bg-transparent justify-start text-foreground hover:bg-muted"
                  onClick={() => router.push("/manager/analytics/audience")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  {t("Gérer l'audience", "Manage Audience")}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
