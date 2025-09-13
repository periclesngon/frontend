"use client"

import { useState, useMemo } from "react"
import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Star, 
  MessageCircle, 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  DollarSign, 
  CheckCircle,
  TrendingUp,
  Filter,
  UserCheck,
  Shield,
  Crown
} from "lucide-react"
import { useLang } from "@/components/language-provider"
import Link from "next/link"

// No mock data - instructors will be loaded from backend
const instructors: any[] = []

export default function MarketplacePage() {
  const { lang } = useLang()
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)
  
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpeciality, setSelectedSpeciality] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")

  const specialities = ["all", "Grammaire avancée", "Expression écrite", "Compréhension orale", "Préparation TCF", "Business French", "Français médical"]

  const filteredInstructors = useMemo(() => {
    return instructors.filter(instructor => {
      const matchesSearch = instructor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           instructor.specialities?.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesSpeciality = selectedSpeciality === "all" || instructor.specialities?.includes(selectedSpeciality)
      const matchesPrice = priceRange === "all" || 
                          (priceRange === "low" && instructor.hourlyRate <= 35) ||
                          (priceRange === "medium" && instructor.hourlyRate > 35 && instructor.hourlyRate <= 45) ||
                          (priceRange === "high" && instructor.hourlyRate > 45)
      const matchesAvailability = availabilityFilter === "all" || 
                                 (availabilityFilter === "online" && instructor.online) ||
                                 (availabilityFilter === "available" && instructor.availability?.includes("maintenant"))
      
      return matchesSearch && matchesSpeciality && matchesPrice && matchesAvailability
    })
  }, [searchQuery, selectedSpeciality, priceRange, availabilityFilter])

  return (
    <PageShell>
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-background py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <Badge className="mb-6 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-4 py-2 text-sm font-semibold">
              <Crown className="h-4 w-4 mr-2" />
              {t("MARKETPLACE PRO+", "PRO+ MARKETPLACE")}
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-black text-foreground mb-6 leading-tight">
              {t("Marketplace", "Marketplace")} <br />
              <span className="text-green-600 dark:text-green-400">Instructeurs</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              {t(
                "Connectez-vous avec nos instructeurs certifiés pour des sessions personnalisées. Disponible uniquement pour les abonnés Pro+.",
                "Connect with our certified instructors for personalized sessions. Available only for Pro+ subscribers."
              )}
            </p>

            {/* Features */}
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold text-foreground mb-8">Fonctionnalités :</h3>
              <div className="text-left space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">1. Sessions 1-on-1</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Planifiez des sessions individuelles avec nos instructeurs certifiés. 
                    Choisissez votre instructeur, réservez votre créneau, et progressez à votre rythme.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">2. Instructeurs Non Payés</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Nos instructeurs participent volontairement au marketplace. Ils ne sont pas rémunérés 
                    mais partagent leur expertise pour aider les étudiants Pro+.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">3. Accès Pro+ Exclusif</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Cette fonctionnalité est réservée aux abonnés Pro+. Connectez-vous avec des experts 
                    pour un accompagnement personnalisé dans votre apprentissage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-card rounded-3xl p-8 shadow-sm border border-gray-200 dark:border-gray-800/50">
              <div className="flex flex-col lg:flex-row gap-6 items-center">
                {/* Search */}
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder={t("Rechercher un instructeur...", "Search for an instructor...")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20"
                  />
                </div>
                
                {/* Speciality Filter */}
                <div className="w-full lg:w-auto">
                  <select 
                    value={selectedSpeciality}
                    onChange={(e) => setSelectedSpeciality(e.target.value)}
                    className="w-full lg:w-auto px-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20"
                  >
                    <option value="all">{t("Toutes spécialités", "All specialities")}</option>
                    {specialities.slice(1).map(speciality => (
                      <option key={speciality} value={speciality}>{speciality}</option>
                    ))}
                  </select>
                </div>
                
                {/* Price Filter */}
                <div className="w-full lg:w-auto">
                  <select 
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full lg:w-auto px-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20"
                  >
                    <option value="all">{t("Tous prix", "All prices")}</option>
                    <option value="low">{t("35 CFA/h et moins", "35 CFA/h and less")}</option>
                    <option value="medium">{t("35-45 CFA/h", "35-45 CFA/h")}</option>
                    <option value="high">{t("45 CFA/h et plus", "45 CFA/h and more")}</option>
                  </select>
                </div>
                
                {/* Availability Filter */}
                <div className="w-full lg:w-auto">
                  <select 
                    value={availabilityFilter}
                    onChange={(e) => setAvailabilityFilter(e.target.value)}
                    className="w-full lg:w-auto px-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20"
                  >
                    <option value="all">{t("Toutes disponibilités", "All availability")}</option>
                    <option value="online">{t("En ligne", "Online")}</option>
                    <option value="available">{t("Disponible maintenant", "Available now")}</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instructors Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
                {t("Instructeurs Disponibles", "Available Instructors")}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                {t(
                  "Découvrez nos instructeurs certifiés et planifiez vos sessions personnalisées",
                  "Discover our certified instructors and schedule your personalized sessions"
                )}
              </p>
            </div>

            {instructors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInstructors.map((instructor) => (
                  <div
                    key={instructor.id}
                    className="bg-card rounded-2xl border border-gray-200 dark:border-gray-800/30 overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
                  >
                    {/* Instructor Header */}
                    <div className="p-6 pb-4">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="relative">
                          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
                            {instructor.name?.charAt(0) || "?"}
                          </div>
                          {instructor.online && (
                            <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-background"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg text-foreground truncate">
                              {instructor.name || "Instructeur"}
                            </h3>
                            {instructor.verified && (
                              <CheckCircle className="h-4 w-4 text-blue-500" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium text-foreground">{instructor.rating || "0"}</span>
                              <span className="text-sm text-muted-foreground">({instructor.reviews || 0})</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span className="truncate">{instructor.location || "Non spécifié"}</span>
                          </div>
                        </div>
                      </div>

                      {/* Specialities */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {instructor.specialities?.slice(0, 2).map((speciality: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {speciality}
                          </Badge>
                        ))}
                        {instructor.specialities?.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{instructor.specialities.length - 2}
                          </Badge>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-foreground">{instructor.completedSessions || 0}</div>
                          <div className="text-xs text-muted-foreground">{t("Sessions", "Sessions")}</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-foreground">{instructor.followers || 0}</div>
                          <div className="text-xs text-muted-foreground">{t("Abonnés", "Followers")}</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-foreground">{instructor.responseTime || "—"}</div>
                          <div className="text-xs text-muted-foreground">{t("Réponse", "Response")}</div>
                        </div>
                      </div>
                    </div>

                    {/* Instructor Footer */}
                    <div className="px-6 pb-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span className="text-lg font-bold text-foreground">{instructor.hourlyRate || 0} CFA/h</span>
                        </div>
                        <Badge
                          variant={instructor.online ? "default" : "secondary"}
                          className={instructor.online ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" : ""}
                        >
                          {instructor.online ? t("En ligne", "Online") : t("Hors ligne", "Offline")}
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
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-muted/50 rounded-full flex items-center justify-center">
                  <UserCheck className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {t("Aucun instructeur disponible", "No instructors available")}
                </h3>
                <p className="text-muted-foreground">
                  {t("Les instructeurs seront bientôt disponibles", "Instructors will be available soon")}
                </p>
              </div>
            )}

            {filteredInstructors.length === 0 && instructors.length > 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-muted/50 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {t("Aucun instructeur trouvé", "No instructors found")}
                </h3>
                <p className="text-muted-foreground">
                  {t("Essayez de modifier vos critères de recherche", "Try adjusting your search criteria")}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </PageShell>
  )
}
