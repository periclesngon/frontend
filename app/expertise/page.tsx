"use client"

import { useState } from "react"
import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { 
  Brain,
  Clock,
  User,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Users,
  MessageCircle,
  Calendar,
  Star,
  Search
} from "lucide-react"

// Note: Using simple translation function for now
const useLang = () => ({ lang: "fr" })
const t = (fr: string, en: string) => fr // Always return French for simplicity

// Mock data pour les feedbacks IA de l'élève
const studentFeedbacks = [
  {
    id: 1,
    subject: "Expression écrite - Lettre formelle",
    submittedText: "Monsieur, je vous écrit pour demander des informations sur votre cours de français. J'ai été très intéressé par votre annonce...",
    aiConfidence: 85,
    aiFeedback: "Correction automatique : 'je vous écris' (pas 'écrit'). Le reste du texte est bien structuré.",
    status: "ai_completed", // ai_completed, pending_human, human_completed
    submittedAt: "Il y a 2h",
    difficulty: "Facile",
    corrections: 3
  },
  {
    id: 2,
    subject: "Compréhension orale - Accent québécois",
    submittedText: "J'sus allé magasonner hier pis j'ai rencontré mon chum au dépanneur...",
    aiConfidence: 45,
    aiFeedback: "L'IA hésite sur la transcription de l'accent québécois. Recommandation : révision humaine par un expert francophone canadien.",
    status: "pending_human",
    submittedAt: "Il y a 1 jour",
    difficulty: "Complexe",
    assignedReviewer: "Prof. Marie Dubois (Spécialiste Québec)",
    corrections: 8
  },
  {
    id: 3,
    subject: "Production orale - Niveau C2",
    submittedText: "Dans cette présentation, je vais aborder les enjeux contemporains de la mondialisation en m'appuyant sur...",
    aiConfidence: 60,
    aiFeedback: "Le niveau semble approprié pour C2 mais l'IA hésite sur certaines nuances stylistiques. Vérification humaine recommandée.",
    status: "human_completed",
    submittedAt: "Il y a 3 jours",
    difficulty: "Expert",
    humanFeedback: "Excellent niveau C2. Vocabulaire précis et structure argumentative solide. Quelques suggestions mineures sur l'articulation.",
    reviewedBy: "Prof. Jean Martin",
    corrections: 2
  },
  {
    id: 4,
    subject: "Grammaire - Subjonctif vs Indicatif",
    submittedText: "Je pense qu'il faut que tu viens demain car il est possible que...",
    aiConfidence: 30,
    aiFeedback: "Confusion entre subjonctif et indicatif détectée. L'IA n'est pas certaine du contexte exact. Révision humaine nécessaire.",
    status: "ai_completed",
    submittedAt: "Il y a 5h",
    difficulty: "Moyen",
    corrections: 5
  }
]

// Mock data pour les encadreurs disponibles
const availableReviewers = [
  {
    id: 1,
    name: "Prof. Marie Dubois",
    specialty: "Français québécois, Dialectes",
    rating: 4.9,
    responseTime: "< 12h",
    available: true
  },
  {
    id: 2,
    name: "Prof. Jean Martin", 
    specialty: "Niveaux avancés C1-C2",
    rating: 4.8,
    responseTime: "< 24h",
    available: true
  },
  {
    id: 3,
    name: "Prof. Sophie Laurent",
    specialty: "Expression écrite, Style",
    rating: 4.7,
    responseTime: "< 18h",
    available: false
  }
]

export default function ExpertisePage() {
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null)
  const [showReviewerSelection, setShowReviewerSelection] = useState(false)
  const [selectedReviewer, setSelectedReviewer] = useState<any>(null)

  const getStatusBadge = (status: string) => {
    const badges = {
      ai_completed: { label: "IA Terminé", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300", icon: CheckCircle },
      pending_human: { label: "Révision en cours", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300", icon: Clock },
      human_completed: { label: "Révisé par expert", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300", icon: Users }
    }
    return badges[status as keyof typeof badges] || badges.ai_completed
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-600 dark:text-green-400"
    if (confidence >= 60) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  const handleMoreClick = (feedback: any) => {
    setSelectedFeedback(feedback)
  }

  const handleSubmitForReview = () => {
    setShowReviewerSelection(true)
  }

  const handleReviewerSelect = (reviewer: any) => {
    setSelectedReviewer(reviewer)
  }

  const handleConfirmSubmission = () => {
    // Logique pour soumettre à l'encadreur
    setShowReviewerSelection(false)
    setSelectedFeedback(null)
    setSelectedReviewer(null)
    // Ici on mettrait à jour le status du feedback à "pending_human"
  }

  return (
    <PageShell>
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-background py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <Badge className="mb-6 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-4 py-2 text-sm font-semibold">
              <Brain className="h-4 w-4 mr-2" />
              {t("CORRECTION INTELLIGENTE", "SMART CORRECTION")}
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-black text-foreground mb-6 leading-tight">
              {t("Mes Feedbacks", "My Feedbacks")} <br />
              <span className="text-green-600 dark:text-green-400">IA + Humains</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              {t(
                "Tous vos feedbacks IA sont ici. L'IA corrige 80% automatiquement, les cas complexes sont envoyés à nos experts humains.",
                "All your AI feedbacks are here. AI corrects 80% automatically, complex cases are sent to our human experts."
              )}
            </p>

            {/* Comment ça marche - Explication textuelle */}
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold text-foreground mb-8">Comment ça marche :</h3>
              <div className="text-left space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">1. IA Instantanée</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    L'intelligence artificielle analyse votre texte en temps réel et corrige automatiquement 80% des erreurs : 
                    grammaire, orthographe, syntaxe, conjugaison. Cette première correction est instantanée et gratuite.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">2. Révision Humaine</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Pour les 20% de cas complexes (nuances stylistiques, expressions idiomatiques, contexte culturel), 
                    le système envoie automatiquement votre texte à nos experts humains certifiés. Vous recevez une 
                    notification "Envoyé pour révision humaine".
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">3. Résultat Final</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Vous recevez une correction complète sous 24h maximum, combinant la rapidité de l'IA et 
                    l'expertise humaine. Le système apprend de chaque correction pour s'améliorer continuellement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-card rounded-3xl p-8 shadow-sm border border-gray-200 dark:border-gray-800/50">
              <div className="flex flex-col lg:flex-row gap-6 items-center">
                {/* Search */}
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    placeholder={t("Rechercher un feedback...", "Search feedback...")}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20"
                  />
                </div>
                
                {/* Status Filter */}
                <div className="w-full lg:w-auto">
                  <select className="w-full lg:w-auto px-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20">
                    <option value="all">{t("Tous les statuts", "All statuses")}</option>
                    <option value="ai_completed">IA Terminé</option>
                    <option value="pending_human">Révision en cours</option>
                    <option value="human_completed">Révisé par expert</option>
                  </select>
                </div>
                
                {/* Subject Filter */}
                <div className="w-full lg:w-auto">
                  <select className="w-full lg:w-auto px-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20">
                    <option value="all">{t("Tous les sujets", "All subjects")}</option>
                    <option value="expression">Expression écrite</option>
                    <option value="comprehension">Compréhension orale</option>
                    <option value="production">Production orale</option>
                    <option value="grammaire">Grammaire</option>
                  </select>
                </div>
                
                {/* Confidence Filter */}
                <div className="w-full lg:w-auto">
                  <select className="w-full lg:w-auto px-4 py-3 border border-gray-200 dark:border-gray-800/50 rounded-lg dark:bg-gray-800 dark:text-white focus:border-green-500 focus:ring-1 focus:ring-green-500/20 dark:focus:border-green-400 dark:focus:ring-green-400/20">
                    <option value="all">{t("Toute confiance", "All confidence")}</option>
                    <option value="high">Élevée (80%+)</option>
                    <option value="medium">Moyenne (60-79%)</option>
                    <option value="low">Faible (&lt;60%)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feedbacks Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
                {t("Vos Feedbacks", "Your Feedbacks")}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                {t(
                  "Consultez tous vos feedbacks IA et soumettez les cas complexes pour révision humaine",
                  "View all your AI feedbacks and submit complex cases for human review"
                )}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {studentFeedbacks.map((feedback) => {
                const statusBadge = getStatusBadge(feedback.status)
                const StatusIcon = statusBadge.icon
                
                return (
                  <div key={feedback.id} className="bg-card rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-800/30 hover:shadow-lg transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                      <Badge className={`${statusBadge.color} text-xs font-medium flex items-center gap-1`}>
                        <StatusIcon className="h-3 w-3" />
                        {statusBadge.label}
                      </Badge>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {feedback.subject}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                        {feedback.submittedText.substring(0, 100)}...
                      </p>
                      
                      {/* Métadonnées */}
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {feedback.submittedAt}
                        </div>
                        <div className="flex items-center gap-1">
                          <Brain className="h-3 w-3" />
                          <span className={getConfidenceColor(feedback.aiConfidence)}>
                            {feedback.aiConfidence}% confiance
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          {feedback.corrections} corrections
                        </div>
                      </div>
                      
                      {/* Action */}
                      <Button 
                        onClick={() => handleMoreClick(feedback)}
                        className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 flex items-center justify-center gap-2"
                        size="sm"
                      >
                        {t("Voir plus", "See more")}
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Modal détail feedback */}
        {selectedFeedback && (
          <Dialog open={!!selectedFeedback} onOpenChange={() => setSelectedFeedback(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{selectedFeedback.subject}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Texte soumis */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Texte soumis :</h4>
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    <p className="text-gray-700 dark:text-gray-300">{selectedFeedback.submittedText}</p>
                  </div>
                </div>

                {/* Feedback IA */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Brain className="h-4 w-4 text-green-600" />
                    Feedback IA (Confiance: <span className={getConfidenceColor(selectedFeedback.aiConfidence)}>{selectedFeedback.aiConfidence}%</span>)
                  </h4>
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800/30">
                    <p className="text-gray-700 dark:text-gray-300">{selectedFeedback.aiFeedback}</p>
                  </div>
                </div>

                {/* Feedback humain si disponible */}
                {selectedFeedback.humanFeedback && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <User className="h-4 w-4 text-blue-600" />
                      Feedback Expert ({selectedFeedback.reviewedBy})
                    </h4>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800/30">
                      <p className="text-gray-700 dark:text-gray-300">{selectedFeedback.humanFeedback}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  {selectedFeedback.status === 'ai_completed' && selectedFeedback.aiConfidence < 80 && (
                    <Button onClick={handleSubmitForReview} className="bg-blue-600 hover:bg-blue-700">
                      <Users className="h-4 w-4 mr-2" />
                      Soumettre pour révision humaine
                    </Button>
                  )}
                  
                  <Button variant="outline" onClick={() => setSelectedFeedback(null)}>
                    Fermer
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Modal sélection encadreur */}
        {showReviewerSelection && (
          <Dialog open={showReviewerSelection} onOpenChange={() => setShowReviewerSelection(false)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Choisir un encadreur</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300">
                  Sélectionnez un expert pour réviser votre texte :
                </p>
                
                {availableReviewers.map((reviewer) => (
                  <div 
                    key={reviewer.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedReviewer?.id === reviewer.id 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                        : 'border-gray-200 dark:border-gray-800/30 hover:border-gray-300 dark:hover:border-gray-700/50'
                    } ${!reviewer.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={() => reviewer.available && handleReviewerSelect(reviewer)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">{reviewer.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{reviewer.specialty}</p>
                        <div className="flex items-center gap-4 mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span className="text-xs">{reviewer.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span className="text-xs">{reviewer.responseTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {reviewer.available ? (
                          <Badge className="bg-green-100 text-green-800">Disponible</Badge>
                        ) : (
                          <Badge className="bg-gray-100 text-gray-800">Occupé</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    onClick={handleConfirmSubmission}
                    disabled={!selectedReviewer}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Confirmer la soumission
                  </Button>
                  <Button variant="outline" onClick={() => setShowReviewerSelection(false)}>
                    Annuler
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </main>
    </PageShell>
  )
}