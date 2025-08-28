"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import {
  ArrowLeft,
  Search,
  Filter,
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  Calendar,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ManagerPostsPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  // Mock posts data
  const posts = [
    {
      id: 1,
      content: "Nouvelle leçon de grammaire française disponible ! Parfait pour les niveaux A2-B1. Qu'en pensez-vous ?",
      images: ["/placeholder.svg?height=300&width=400"],
      likes: 45,
      comments: 12,
      shares: 8,
      views: 234,
      createdAt: "2024-01-20T10:30:00Z",
      privacy: "public",
      status: "published",
    },
    {
      id: 2,
      content:
        "Astuce du jour : Pour améliorer votre prononciation française, écoutez des podcasts français 15 minutes par jour. Cela fait vraiment la différence ! 🎧",
      images: [],
      likes: 67,
      comments: 23,
      shares: 15,
      views: 456,
      createdAt: "2024-01-19T14:15:00Z",
      privacy: "public",
      status: "published",
    },
    {
      id: 3,
      content:
        "Préparation d'un nouveau cours sur les expressions idiomatiques françaises. Quelles expressions aimeriez-vous apprendre ?",
      images: ["/placeholder.svg?height=300&width=400", "/placeholder.svg?height=300&width=400"],
      likes: 89,
      comments: 34,
      shares: 22,
      views: 678,
      createdAt: "2024-01-18T09:45:00Z",
      privacy: "students",
      status: "published",
    },
  ]

  const getPrivacyColor = (privacy: string) => {
    switch (privacy) {
      case "public":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "students":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      case "private":
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="text-white hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t("Retour", "Back")}
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{t("Mes Posts", "My Posts")}</h1>
            <p className="text-white">{t("Gérez tous vos posts publiés", "Manage all your published posts")}</p>
          </div>
        </div>
        <Button
          onClick={() => router.push("/manager/posts/create")}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <Edit className="w-4 h-4 mr-2" />
          {t("Nouveau Post", "New Post")}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">{t("Posts Totaux", "Total Posts")}</CardTitle>
            <Edit className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{posts.length}</div>
            <p className="text-xs text-green-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +2 {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">{t("Total Likes", "Total Likes")}</CardTitle>
            <Heart className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{posts.reduce((acc, post) => acc + post.likes, 0)}</div>
            <p className="text-xs text-red-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +15% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">{t("Commentaires", "Comments")}</CardTitle>
            <MessageCircle className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{posts.reduce((acc, post) => acc + post.comments, 0)}</div>
            <p className="text-xs text-blue-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">{t("Vues Totales", "Total Views")}</CardTitle>
            <Eye className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{posts.reduce((acc, post) => acc + post.views, 0)}</div>
            <p className="text-xs text-purple-400 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +22% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white w-4 h-4" />
          <Input
            placeholder={t("Rechercher dans mes posts...", "Search in my posts...")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white"
          />
        </div>
        <Button variant="outline" className="border-gray-700 text-white bg-transparent">
          <Filter className="w-4 h-4 mr-2" />
          {t("Filtres", "Filters")}
        </Button>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <Card key={post.id} className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">M</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-semibold">Manager</span>
                      <Badge variant="outline" className={getPrivacyColor(post.privacy)}>
                        {t(post.privacy, post.privacy)}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-white">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(post.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-white hover:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
                    <DropdownMenuItem className="text-white hover:bg-gray-700">
                      <Edit className="w-4 h-4 mr-2" />
                      {t("Modifier", "Edit")}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-white hover:bg-gray-700">
                      <Eye className="w-4 h-4 mr-2" />
                      {t("Voir", "View")}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-400 hover:bg-gray-700">
                      <Trash2 className="w-4 h-4 mr-2" />
                      {t("Supprimer", "Delete")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Post Content */}
              <p className="text-white text-lg">{post.content}</p>

              {/* Post Images */}
              {post.images.length > 0 && (
                <div className={`grid gap-2 ${post.images.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                  {post.images.map((image, index) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`Post image ${index + 1}`}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}

              {/* Post Stats */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2 text-white">
                    <Heart className="w-4 h-4 text-red-400" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white">
                    <MessageCircle className="w-4 h-4 text-blue-400" />
                    <span>{post.comments}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white">
                    <Share2 className="w-4 h-4 text-green-400" />
                    <span>{post.shares}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white">
                    <Eye className="w-4 h-4 text-purple-400" />
                    <span>{post.views}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
