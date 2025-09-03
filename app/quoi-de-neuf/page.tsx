"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { Heart, MessageSquare, Share2, Lock, CheckCircle, Shield, Send, Store, Star, MapPin, DollarSign, MessageCircle, Calendar, Search, TrendingUp, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { useLang } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SiteHeader from "@/components/site-header"

type Post = {
  id: string
  author: string
  role: "Manager" | "Admin"
  verified: boolean
  time: string
  title: string
  preview: string
  media?: string
  public: boolean
  likes: number
  comments: number
  shares: number
  avatar?: string
}

type Tutor = {
  id: string
  name: string
  avatar: string
  rating: number
  reviews: number
  hourlyRate: number
  location: string
  languages: string[]
  specialities: string[]
  experience: string
  availability: string
  verified: boolean
  online: boolean
  followers: number
  completedSessions: number
  responseTime: string
  bio: string
  education: string
  certifications: string[]
}

const SEED: Post[] = [
  {
    id: "1",
    author: "Aïcha",
    role: "Manager",
    verified: true,
    time: "2 h",
    title: "10 erreurs fréquentes au passé composé",
    preview: "Évitez ces pièges courants avec des exemples clairs et des astuces mémorables…",
    media: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    public: true,
    likes: 124,
    comments: 18,
    shares: 12,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
  },
  {
    id: "2",
    author: "Julien",
    role: "Manager",
    verified: true,
    time: "5 h",
    title: "Exercices d'écoute B1: comprendre l'essentiel",
    preview: "Entraînez-vous avec des dialogues réalistes et des questions ciblées…",
    media: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    public: false,
    likes: 89,
    comments: 10,
    shares: 4,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
  },
  {
    id: "3",
    author: "Admin",
    role: "Admin",
    verified: true,
    time: "1 j",
    title: "Nouveaux parcours personnalisés disponibles",
    preview: "Des recommandations basées sur vos erreurs fréquentes et vos objectifs…",
    media: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    public: true,
    likes: 156,
    comments: 25,
    shares: 30,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
  },
  {
    id: "4",
    author: "Marie",
    role: "Manager",
    verified: true,
    time: "3 h",
    title: "Stratégies pour réussir l'expression écrite",
    preview: "Découvrez les techniques qui font la différence dans vos productions écrites…",
    media: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    public: true,
    likes: 67,
    comments: 8,
    shares: 15,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
  },
  {
    id: "5",
    author: "Pierre",
    role: "Manager",
    verified: true,
    time: "6 h",
    title: "Grammaire avancée: les subjonctifs",
    preview: "Maîtrisez l'utilisation du subjonctif dans différents contextes grammaticaux…",
    media: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
    public: true,
    likes: 98,
    comments: 14,
    shares: 8,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
  },
]

const TUTORS_DATA: Tutor[] = [
  {
    id: "1",
    name: "Dr. Sophie Laurent",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
    rating: 4.9,
    reviews: 127,
    hourlyRate: 45,
    location: "Paris, France",
    languages: ["Français", "Anglais", "Espagnol"],
    specialities: ["Grammaire avancée", "Expression écrite", "Préparation TCF"],
    experience: "8 ans d'expérience",
    availability: "Disponible maintenant",
    verified: true,
    online: true,
    followers: 1247,
    completedSessions: 892,
    responseTime: "< 2h",
    bio: "Professeure agrégée de français avec spécialisation en FLE. Expert en préparation aux examens officiels.",
    education: "Doctorat en Linguistique - Sorbonne",
    certifications: ["DELF/DALF", "TCF", "FLE"]
  },
  {
    id: "2",
    name: "Prof. Ahmed Benali",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
    rating: 4.8,
    reviews: 89,
    hourlyRate: 38,
    location: "Lyon, France",
    languages: ["Français", "Arabe", "Anglais"],
    specialities: ["Compréhension orale", "Prononciation", "Culture française"],
    experience: "6 ans d'expérience",
    availability: "Disponible dans 2h",
    verified: true,
    online: false,
    followers: 892,
    completedSessions: 567,
    responseTime: "< 4h",
    bio: "Spécialiste en phonétique et phonologie. Approche communicative et culturelle.",
    education: "Master en Didactique des Langues - Lyon 2",
    certifications: ["FLE", "TCF", "DELF"]
  },
  {
    id: "3",
    name: "Marie-Claire Dubois",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
    rating: 4.7,
    reviews: 156,
    hourlyRate: 42,
    location: "Montréal, Canada",
    languages: ["Français", "Anglais"],
    specialities: ["Expression orale", "Business French", "Immigration"],
    experience: "10 ans d'expérience",
    availability: "Disponible maintenant",
    verified: true,
    online: true,
    followers: 2034,
    completedSessions: 1245,
    responseTime: "< 1h",
    bio: "Consultante en français des affaires et spécialiste en préparation aux tests d'immigration.",
    education: "Master en Commerce International - HEC Montréal",
    certifications: ["TCF Canada", "TEF Canada", "Business French"]
  },
  {
    id: "4",
    name: "Jean-Pierre Moreau",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
    rating: 4.6,
    reviews: 73,
    hourlyRate: 35,
    location: "Bordeaux, France",
    languages: ["Français", "Anglais", "Italien"],
    specialities: ["Littérature", "Histoire", "Civilisation française"],
    experience: "5 ans d'expérience",
    availability: "Disponible demain",
    verified: true,
    online: false,
    followers: 567,
    completedSessions: 423,
    responseTime: "< 6h",
    bio: "Passionné de littérature française et d'histoire. Approche culturelle et immersive.",
    education: "Master en Littérature Française - Bordeaux 3",
    certifications: ["FLE", "TCF", "DELF"]
  },
  {
    id: "5",
    name: "Isabelle Chen",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56",
    rating: 4.9,
    reviews: 94,
    hourlyRate: 48,
    location: "Toronto, Canada",
    languages: ["Français", "Mandarin", "Anglais"],
    specialities: ["Préparation TEF", "Français médical", "Traduction"],
    experience: "7 ans d'expérience",
    availability: "Disponible maintenant",
    verified: true,
    online: true,
    followers: 1456,
    completedSessions: 789,
    responseTime: "< 2h",
    bio: "Spécialiste en français médical et traductrice certifiée. Expert en préparation aux tests d'immigration.",
    education: "Master en Traduction - Université de Montréal",
    certifications: ["TEF Canada", "Traducteur agréé", "Français médical"]
  }
]



export default function QuoiDeNeufPage() {
  const { lang } = useLang()
  const { theme } = useTheme()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)
  
  const [posts, setPosts] = useState<Post[]>(SEED)
  const [loading, setLoading] = useState(false)
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [newPostContent, setNewPostContent] = useState("")
  const [newPostTitle, setNewPostTitle] = useState("")
  const [subscribed] = useState(true) // Mock subscription status
  
  // Tutor marketplace states
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpeciality, setSelectedSpeciality] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")

  const handleCreatePost = () => {
    if (newPostTitle.trim() && newPostContent.trim()) {
      const newPost: Post = {
        id: (posts.length + 1).toString(),
        author: "Vous",
        role: "Manager",
        verified: false,
        time: "Maintenant",
        title: newPostTitle,
        preview: newPostContent,
        media: undefined,
        public: true,
        likes: 0,
        comments: 0,
        shares: 0,
        avatar: "/placeholder.svg?height=56&width=56&query=profile"
      }
      setPosts([newPost, ...posts])
      setNewPostTitle("")
      setNewPostContent("")
      setShowCreatePost(false)
    }
  }

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ))
  }

  const filteredTutors = useMemo(() => {
    return TUTORS_DATA.filter(tutor => {
      const matchesSearch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           tutor.specialities.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesSpeciality = selectedSpeciality === "all" || tutor.specialities.includes(selectedSpeciality)
      const matchesPrice = priceRange === "all" || 
                          (priceRange === "low" && tutor.hourlyRate <= 35) ||
                          (priceRange === "medium" && tutor.hourlyRate > 35 && tutor.hourlyRate <= 45) ||
                          (priceRange === "high" && tutor.hourlyRate > 45)
      const matchesAvailability = availabilityFilter === "all" || 
                                 (availabilityFilter === "online" && tutor.online) ||
                                 (availabilityFilter === "available" && tutor.availability.includes("maintenant"))
      
      return matchesSearch && matchesSpeciality && matchesPrice && matchesAvailability
    })
  }, [searchQuery, selectedSpeciality, priceRange, availabilityFilter])

  const specialities = ["all", "Grammaire avancée", "Expression écrite", "Compréhension orale", "Préparation TCF", "Business French", "Français médical", "Test"]

  const shown = posts

  return (
    <div className="min-h-screen bg-background">
      {/* Site Header */}
      <SiteHeader />

      {/* Main Content */}
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Header with Tabs */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-foreground">
                  {t("Centre Communautaire", "Community Center")}
                </h1>
                {/* White circular dot indicator - only in light mode */}
                {theme === "light" && (
                  <div className="relative">
                    <div className="w-3 h-3 bg-white rounded-full border-2 border-[#2ECC71] shadow-sm animate-pulse"></div>
                  </div>
                )}
              </div>
              <p className="text-muted-foreground">
                {t("Actualités et marketplace des tuteurs", "News and tutor marketplace")}
              </p>
            </div>
          </div>

          <Tabs defaultValue="actualites" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto bg-card border border-border">
              <TabsTrigger value="actualites" className="flex items-center gap-2 data-[state=active]:bg-[#2ECC71] data-[state=active]:text-black">
                <MessageSquare className="h-4 w-4" />
                {t("Actualités", "News")}
              </TabsTrigger>
              <TabsTrigger value="marketplace" className="flex items-center gap-2 data-[state=active]:bg-[#2ECC71] data-[state=active]:text-black">
                <Store className="h-4 w-4" />
                {t("Marketplace", "Marketplace")}
              </TabsTrigger>
            </TabsList>

            {/* Actualités Tab - Social Media Style */}
            <TabsContent value="actualites" className="mt-8">
              <div className="max-w-2xl mx-auto">
                {/* Create Post Section - Instagram Style */}
                <div className="bg-card rounded-2xl border border-border shadow-sm mb-6">
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#2ECC71] to-[#27AE60] flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <Button
                        onClick={() => setShowCreatePost(true)}
                        className="flex-1 justify-start bg-muted hover:bg-muted/80 text-muted-foreground rounded-full h-10"
                      >
                        {t("Partagez quelque chose...", "Share something...")}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Create Post Modal */}
                {showCreatePost && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-card rounded-2xl border border-border shadow-xl w-full max-w-md">
                      <div className="p-6">
                        <h3 className="text-lg font-semibold mb-4">{t("Créer un post", "Create a post")}</h3>
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder={t("Titre du post", "Post title")}
                            value={newPostTitle}
                            onChange={(e) => setNewPostTitle(e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                          />
                          <Textarea
                            placeholder={t("Contenu du post", "Post content")}
                            value={newPostContent}
                            onChange={(e) => setNewPostContent(e.target.value)}
                            className="min-h-[100px] resize-none"
                          />
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setShowCreatePost(false)}>
                              {t("Annuler", "Cancel")}
                            </Button>
                            <Button 
                              onClick={handleCreatePost} 
                              disabled={!newPostTitle.trim() || !newPostContent.trim()}
                              className="bg-[#2ECC71] hover:bg-[#2ECC71]/90 text-black"
                            >
                              <Send className="h-4 w-4 mr-2" />
                              {t("Publier", "Publish")}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Posts Feed - Instagram Style */}
                <div className="space-y-6">
                  {loading ? (
                    <>
                      <SkeletonCard />
                      <SkeletonCard />
                      <SkeletonCard />
                    </>
                  ) : shown.length === 0 ? (
                    <EmptyState />
                  ) : (
                    shown.map((p, idx) => (
                      <article
                        key={p.id}
                        className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden"
                        style={{ animation: `fadeUp 220ms ease-out ${idx * 60}ms both` as any }}
                      >
                        {/* Post Header */}
                        <div className="p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="relative">
                              <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-border">
                                <Image
                                  src={p.avatar || "/placeholder.svg?height=56&width=56&query=profile"}
                                  alt={`${p.author} profile`}
                                  width={40}
                                  height={40}
                                  className="object-cover"
                                />
                              </div>
                              {p.verified && (
                                <div className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full flex items-center justify-center border-2 border-background ${
                                  p.role === "Admin" ? "bg-purple-500" : "bg-[#2ECC71]"
                                }`}>
                                  {p.role === "Admin" ? (
                                    <Shield className="h-2.5 w-2.5 text-white" />
                                  ) : (
                                    <CheckCircle className="h-2.5 w-2.5 text-white" />
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{p.author}</span>
                                <Badge
                                  variant={p.role === "Admin" ? "default" : "secondary"}
                                  className={`text-xs ${
                                    p.role === "Admin"
                                      ? "bg-purple-500 text-white"
                                      : "bg-[#2ECC71]/10 text-[#2ECC71] border border-[#2ECC71]/20"
                                  }`}
                                >
                                  {p.role}
                                </Badge>
                              </div>
                              <span className="text-sm text-muted-foreground">{p.time}</span>
                            </div>
                          </div>

                          {/* Post Content */}
                          <div className="space-y-3">
                            <h3 className="text-lg font-semibold text-foreground leading-tight">
                              {p.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">{p.preview}</p>
                          </div>
                        </div>

                        {/* Post Media */}
                        {p.media && (
                          <div className="relative aspect-video w-full overflow-hidden">
                            <Image
                              src={p.media || "/placeholder.svg"}
                              alt={lang === "fr" ? "Aperçu du média" : "Media preview"}
                              fill
                              className="object-cover"
                            />
                            {!p.public && !subscribed && (
                              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm grid place-items-center text-white">
                                <div className="flex flex-col items-center gap-4 text-center p-6">
                                  <div className="p-4 rounded-full bg-white/20">
                                    <Lock className="h-8 w-8" />
                                  </div>
                                  <div className="space-y-2">
                                    <span className="text-lg font-bold">
                                      {lang === "fr" ? "Contenu Premium" : "Premium Content"}
                                    </span>
                                    <span className="text-sm font-medium max-w-xs block">
                                      {lang === "fr" 
                                        ? "Abonnez-vous pour accéder à ce contenu exclusif" 
                                        : "Subscribe to access this exclusive content"
                                      }
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Post Actions */}
                        <div className="p-4 pt-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleLike(p.id)}
                                className="flex items-center gap-2 text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-2"
                              >
                                <Heart className="h-5 w-5" />
                                <span className="font-medium">{p.likes}</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="flex items-center gap-2 text-muted-foreground hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 p-2"
                              >
                                <MessageSquare className="h-5 w-5" />
                                <span className="font-medium">{p.comments}</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="flex items-center gap-2 text-muted-foreground hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-950/20 p-2"
                              >
                                <Share2 className="h-5 w-5" />
                                <span className="font-medium">{p.shares}</span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Marketplace Tab */}
            <TabsContent value="marketplace" className="mt-8">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      {t("Marketplace des Tuteurs", "Tutor Marketplace")}
                    </h2>
                    <p className="text-muted-foreground">
                      {t("Trouvez le tuteur parfait pour vos besoins", "Find the perfect tutor for your needs")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950/20 dark:text-green-400 dark:border-green-800">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {t("Pro+", "Pro+")}
                    </Badge>
                  </div>
                </div>

                {/* Search and Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="md:col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={t("Rechercher un tuteur...", "Search for a tutor...")}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <select
                      value={selectedSpeciality}
                      onChange={(e) => setSelectedSpeciality(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    >
                      <option value="all">{t("Toutes spécialités", "All specialities")}</option>
                      {specialities.slice(1).map(speciality => (
                        <option key={speciality} value={speciality}>{speciality}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    >
                      <option value="all">{t("Tous prix", "All prices")}</option>
                      <option value="low">{t("€35/h et moins", "€35/h and less")}</option>
                      <option value="medium">{t("€35-45/h", "€35-45/h")}</option>
                      <option value="high">{t("€45/h et plus", "€45/h and more")}</option>
                    </select>
                  </div>
                </div>

                {/* Tutors Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTutors.map((tutor) => (
                    <div
                      key={tutor.id}
                      className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-1"
                    >
                      {/* Tutor Header */}
                      <div className="p-6 pb-4">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="relative">
                            <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-border shadow-sm">
                              <Image
                                src={tutor.avatar}
                                alt={`${tutor.name} profile`}
                                width={64}
                                height={64}
                                className="object-cover"
                              />
                            </div>
                            {tutor.online && (
                              <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-background"></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-lg text-foreground truncate">
                                {tutor.name}
                              </h3>
                              {tutor.verified && (
                                <CheckCircle className="h-4 w-4 text-blue-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="text-sm font-medium text-foreground">{tutor.rating}</span>
                                <span className="text-sm text-muted-foreground">({tutor.reviews})</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span className="truncate">{tutor.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Specialities */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {tutor.specialities.slice(0, 2).map((speciality, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {speciality}
                            </Badge>
                          ))}
                          {tutor.specialities.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{tutor.specialities.length - 2}
                            </Badge>
                          )}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                          <div>
                            <div className="text-lg font-bold text-foreground">{tutor.completedSessions}</div>
                            <div className="text-xs text-muted-foreground">{t("Sessions", "Sessions")}</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-foreground">{tutor.followers}</div>
                            <div className="text-xs text-muted-foreground">{t("Abonnés", "Followers")}</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-foreground">{tutor.responseTime}</div>
                            <div className="text-xs text-muted-foreground">{t("Réponse", "Response")}</div>
                          </div>
                        </div>
                      </div>

                      {/* Tutor Footer */}
                      <div className="px-6 pb-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-green-600" />
                            <span className="text-lg font-bold text-foreground">€{tutor.hourlyRate}/h</span>
                          </div>
                          <Badge
                            variant={tutor.online ? "default" : "secondary"}
                            className={tutor.online ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" : ""}
                          >
                            {tutor.online ? t("En ligne", "Online") : t("Hors ligne", "Offline")}
                          </Badge>
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            className="flex-1 gap-2 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                          >
                            <MessageCircle className="h-4 w-4" />
                            {t("Message", "Message")}
                          </Button>
                          <Button 
                            className="flex-1 gap-2 bg-[#2ECC71] hover:bg-[#2ECC71]/90 text-black"
                          >
                            <Calendar className="h-4 w-4" />
                            {t("Réserver", "Book")}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredTutors.length === 0 && (
                  <div className="text-center py-12">
                    <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Search className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {t("Aucun tuteur trouvé", "No tutors found")}
                    </h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                      {t("Essayez de modifier vos critères de recherche", "Try adjusting your search criteria")}
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl border border-border p-6">
      <div className="flex items-start gap-4 mb-5">
        <Skeleton className="h-14 w-14 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
      <div className="space-y-3">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <div className="flex items-center gap-6 pt-5 mt-6 border-t border-border">
        <Skeleton className="h-8 w-16" />
        <Skeleton className="h-8 w-16" />
        <Skeleton className="h-8 w-16" />
      </div>
    </div>
  )
}

function EmptyState() {
  const { lang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)
  
  return (
    <div className="text-center py-12">
      <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
        <MessageSquare className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {lang === "fr" ? "Aucun post pour le moment" : "No posts yet"}
      </h3>
      <p className="text-muted-foreground max-w-sm mx-auto">
        {lang === "fr" 
          ? "Soyez le premier à partager quelque chose avec la communauté !" 
          : "Be the first to share something with the community!"
        }
      </p>
    </div>
  )
}