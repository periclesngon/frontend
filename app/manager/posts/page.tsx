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

interface ManagerPostsPageProps {
  role?: "admin" | "senior" | "content" | "junior"
}

export default function ManagerPostsPage({ role: propRole }: ManagerPostsPageProps = {}) {
  const { t } = useLanguage()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  
  // Determine current role
  const currentRole = propRole || "senior"

  // Empty data array - ready for backend integration
  const posts: any[] = []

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
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <Edit className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">{t("Aucun post", "No posts")}</h3>
          <p className="text-muted-foreground mb-4">{t("Commencez par créer votre premier post", "Start by creating your first post")}</p>
          <Button
            onClick={() => router.push("/manager/posts/create")}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Edit className="w-4 h-4 mr-2" />
            {t("Créer un post", "Create Post")}
          </Button>
        </div>
      ) : (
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
                      <span className="text-white font-semibold">
                        {currentRole === "admin" ? t("Admin", "Admin") : 
                         currentRole === "senior" ? t("Manager", "Manager") :
                         currentRole === "content" ? t("Content Manager", "Content Manager") :
                         t("Junior Manager", "Junior Manager")}
                      </span>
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
      )}
    </div>
  )
}
