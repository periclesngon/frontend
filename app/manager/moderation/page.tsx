"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/language-provider"
import {
  Video,
  Users,
  Shield,
  AlertTriangle,
  Eye,
  Mic,
  MicOff,
  VideoOff,
  UserX,
  Flag,
  Clock,
  Search,
  Crown,
  BookOpen,
  User,
  MoreHorizontal,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface LiveSession {
  id: number
  title: string
  instructor: string
  participants: number
  maxParticipants: number
  status: "live" | "scheduled" | "ended"
  startTime: string
  duration: number
  level: string
  type: string
  reports: number
  moderationNeeded: boolean
}

interface Participant {
  id: number
  name: string
  avatar: string
  role: "student" | "instructor" | "moderator"
  status: "active" | "muted" | "kicked" | "warned"
  joinTime: string
  reports: number
  micEnabled: boolean
  videoEnabled: boolean
}

interface ModerationAction {
  id: number
  sessionId: number
  participantId: number
  action: "mute" | "kick" | "warn" | "ban"
  reason: string
  timestamp: string
  moderator: string
}

interface ManagerRole {
  role: "junior" | "content" | "senior"
  permissions: {
    moderateContent: boolean
    manageUsers: boolean
    viewAnalytics: boolean
  }
}

export default function LiveModerationPage() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const isAdminRoute = pathname.startsWith("/admin")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedLevels, setSelectedLevels] = useState<string[]>([])
  const [selectedSession, setSelectedSession] = useState<LiveSession | null>(null)
  const [currentManager, setCurrentManager] = useState<ManagerRole | null>(null)
  const [moderationActions, setModerationActions] = useState<ModerationAction[]>([])

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const roleParam = urlParams.get("role") || localStorage.getItem("managerRole") || "content"

    const mockManagers = {
      junior: {
        role: "junior" as const,
        permissions: {
          moderateContent: false,
          manageUsers: false,
          viewAnalytics: false,
        },
      },
      content: {
        role: "content" as const,
        permissions: {
          moderateContent: true,
          manageUsers: false,
          viewAnalytics: true,
        },
      },
      senior: {
        role: "senior" as const,
        permissions: {
          moderateContent: true,
          manageUsers: true,
          viewAnalytics: true,
        },
      },
    }

    setCurrentManager(mockManagers[roleParam as keyof typeof mockManagers] || mockManagers.content)
  }, [])

  const mockSessions: LiveSession[] = [
    {
      id: 1,
      title: "Grammaire française avancée - Les temps du passé",
      instructor: "Julien Martin",
      participants: 24,
      maxParticipants: 30,
      status: "live",
      startTime: "14:30",
      duration: 90,
      level: "B2",
      type: "Grammaire",
      reports: 2,
      moderationNeeded: true,
    },
    {
      id: 2,
      title: "Préparation TCF - Expression orale",
      instructor: "Aïcha Benali",
      participants: 18,
      maxParticipants: 25,
      status: "live",
      startTime: "15:00",
      duration: 60,
      level: "C1",
      type: "TCF/TEF",
      reports: 0,
      moderationNeeded: false,
    },
    {
      id: 3,
      title: "Vocabulaire du quotidien - Niveau débutant",
      instructor: "Marie Dubois",
      participants: 32,
      maxParticipants: 35,
      status: "live",
      startTime: "16:00",
      duration: 45,
      level: "A2",
      type: "Vocabulaire",
      reports: 1,
      moderationNeeded: false,
    },
  ]

  const mockParticipants: Participant[] = [
    {
      id: 1,
      name: "Sophie Laurent",
      avatar: "SL",
      role: "student",
      status: "active",
      joinTime: "14:32",
      reports: 0,
      micEnabled: true,
      videoEnabled: true,
    },
    {
      id: 2,
      name: "Pierre Dubois",
      avatar: "PD",
      role: "student",
      status: "warned",
      joinTime: "14:35",
      reports: 2,
      micEnabled: false,
      videoEnabled: true,
    },
    {
      id: 3,
      name: "Emma Wilson",
      avatar: "EW",
      role: "student",
      status: "muted",
      joinTime: "14:30",
      reports: 1,
      micEnabled: false,
      videoEnabled: false,
    },
  ]

  const getRoleInfo = (role: string) => {
    if (isAdminRoute) {
      return {
        label: t("Admin", "Admin"),
        icon: Crown,
        color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      }
    }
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      case "scheduled":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      case "ended":
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const getParticipantStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "muted":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "warned":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20"
      case "kicked":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const handleModerationAction = (participantId: number, action: string, reason: string) => {
    const newAction: ModerationAction = {
      id: Date.now(),
      sessionId: selectedSession?.id || 0,
      participantId,
      action: action as "mute" | "kick" | "warn" | "ban",
      reason,
      timestamp: new Date().toISOString(),
      moderator: currentManager?.role || "manager",
    }

    setModerationActions((prev) => [newAction, ...prev])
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

  const toggleLevelSelection = (level: string) => {
    setSelectedLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]))
  }

  const filteredSessions = mockSessions.filter((session) => {
    const matchesSearch =
      session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || session.status === filterStatus
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(session.level)

    return matchesSearch && matchesStatus && matchesLevel
  })

  if (!currentManager) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    )
  }

  if (!currentManager.permissions.moderateContent) {
    const roleInfo = getRoleInfo(currentManager.role)
    const RoleIcon = roleInfo.icon

    return (
      <div className="min-h-screen p-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-500/10 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2 text-foreground">{t("Accès restreint", "Access Restricted")}</h2>
              <p className="text-muted-foreground mb-4">
                {t(
                  "Votre rôle ne vous permet pas d'accéder à la modération live.",
                  "Your role does not allow access to live moderation.",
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

  return (
    <div className="min-h-screen p-6 bg-background">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t("Modération Live", "Live Moderation")}</h1>
            <p className="text-muted-foreground mt-1">
              {t("Surveillez et modérez les sessions en temps réel", "Monitor and moderate sessions in real-time")}
            </p>
          </div>
          <Badge variant="outline" className={cn("text-sm", roleInfo.color)}>
            <RoleIcon className="w-4 h-4 mr-2" />
            {roleInfo.label}
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                  <Video className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">3</p>
                  <p className="text-sm text-gray-400">{t("Sessions actives", "Active Sessions")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">74</p>
                  <p className="text-sm text-gray-400">{t("Participants totaux", "Total Participants")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <Flag className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">3</p>
                  <p className="text-sm text-gray-400">{t("Signalements", "Reports")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">12</p>
                  <p className="text-sm text-gray-400">{t("Actions aujourd'hui", "Actions Today")}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Filters */}
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardContent className="p-6 space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder={t("Rechercher une session...", "Search session...")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-input border-gray-200 dark:border-gray-700 text-foreground"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48 bg-input border-gray-200 dark:border-gray-700 text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                  <SelectItem value="all" className="text-foreground">
                    {t("Tous les statuts", "All Status")}
                  </SelectItem>
                  <SelectItem value="live" className="text-foreground">
                    {t("En direct", "Live")}
                  </SelectItem>
                  <SelectItem value="scheduled" className="text-foreground">
                    {t("Programmé", "Scheduled")}
                  </SelectItem>
                  <SelectItem value="ended" className="text-foreground">
                    {t("Terminé", "Ended")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{t("Filtrer par niveaux", "Filter by Levels")}</label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {getAvailableLevels(currentManager?.role || "junior").map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => toggleLevelSelection(level)}
                    className={`p-2 rounded-md border text-sm font-medium transition-colors ${
                      selectedLevels.includes(level)
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-input border-gray-200 dark:border-gray-700 text-foreground hover:bg-muted"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              {selectedLevels.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {selectedLevels.map((level) => (
                    <Badge key={level} className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                      {level}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Sessions List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSessions.map((session) => (
            <Card key={session.id} className="bg-card border-gray-200 dark:border-gray-700">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-foreground text-lg">{session.title}</CardTitle>
                    <CardDescription className="text-muted-foreground mt-1">
                      {t("Par", "By")} {session.instructor}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className={getStatusColor(session.status)}>
                      {session.status === "live"
                        ? t("En direct", "Live")
                        : session.status === "scheduled"
                          ? t("Programmé", "Scheduled")
                          : t("Terminé", "Ended")}
                    </Badge>
                    {session.moderationNeeded && (
                      <Badge variant="outline" className="bg-red-500/10 text-red-400 border-red-500/20">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        {t("Attention", "Alert")}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>
                        {session.participants}/{session.maxParticipants}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{session.duration} min</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {session.level}
                    </Badge>
                  </div>
                  {session.reports > 0 && (
                    <div className="flex items-center space-x-1 text-orange-400">
                      <Flag className="w-4 h-4" />
                      <span>{session.reports}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    {t("Commencé à", "Started at")} {session.startTime}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedSession(session)}
                      className="border-gray-200 dark:border-gray-700 bg-transparent"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      {t("Surveiller", "Monitor")}
                    </Button>
                    {session.status === "live" && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Shield className="w-4 h-4 mr-2" />
                            {t("Modérer", "Moderate")}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl bg-card border-gray-200 dark:border-gray-700">
                          <DialogHeader>
                            <DialogTitle className="text-foreground">{session.title}</DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                              {t("Modération en temps réel", "Real-time moderation")}
                            </DialogDescription>
                          </DialogHeader>

                          <Tabs defaultValue="participants" className="w-full">
                            <TabsList className="grid w-full grid-cols-3 bg-muted">
                              <TabsTrigger value="participants" className="text-foreground">
                                {t("Participants", "Participants")}
                              </TabsTrigger>
                              <TabsTrigger value="chat" className="text-foreground">
                                {t("Chat", "Chat")}
                              </TabsTrigger>
                              <TabsTrigger value="actions" className="text-foreground">
                                {t("Actions", "Actions")}
                              </TabsTrigger>
                            </TabsList>

                            <TabsContent value="participants" className="space-y-4">
                              <div className="max-h-96 overflow-y-auto space-y-3">
                                {mockParticipants.map((participant) => (
                                  <div
                                    key={participant.id}
                                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                                  >
                                    <div className="flex items-center space-x-3">
                                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                        <span className="text-foreground font-medium text-sm">{participant.avatar}</span>
                                      </div>
                                      <div>
                                        <p className="font-medium text-foreground">{participant.name}</p>
                                        <div className="flex items-center space-x-2">
                                          <Badge
                                            variant="outline"
                                            className={getParticipantStatusColor(participant.status)}
                                          >
                                            {participant.status}
                                          </Badge>
                                          {participant.reports > 0 && (
                                            <Badge
                                              variant="outline"
                                              className="bg-red-500/10 text-red-400 border-red-500/20"
                                            >
                                              {participant.reports} {t("signalements", "reports")}
                                            </Badge>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                      <div className="flex items-center space-x-1">
                                        {participant.micEnabled ? (
                                          <Mic className="w-4 h-4 text-green-500" />
                                        ) : (
                                          <MicOff className="w-4 h-4 text-red-500" />
                                        )}
                                        {participant.videoEnabled ? (
                                          <Video className="w-4 h-4 text-green-500" />
                                        ) : (
                                          <VideoOff className="w-4 h-4 text-red-500" />
                                        )}
                                      </div>

                                      <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-muted-foreground hover:text-foreground"
                                          >
                                            <MoreHorizontal className="w-4 h-4" />
                                          </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="bg-card border-gray-200 dark:border-gray-700">
                                          <DropdownMenuItem
                                            onClick={() =>
                                              handleModerationAction(participant.id, "mute", "Disrupting session")
                                            }
                                            className="text-yellow-400 hover:bg-yellow-900/20"
                                          >
                                            <MicOff className="w-4 h-4 mr-2" />
                                            {t("Couper le micro", "Mute")}
                                          </DropdownMenuItem>
                                          <DropdownMenuItem
                                            onClick={() =>
                                              handleModerationAction(participant.id, "warn", "Inappropriate behavior")
                                            }
                                            className="text-orange-400 hover:bg-orange-900/20"
                                          >
                                            <AlertTriangle className="w-4 h-4 mr-2" />
                                            {t("Avertir", "Warn")}
                                          </DropdownMenuItem>
                                          <DropdownMenuItem
                                            onClick={() =>
                                              handleModerationAction(participant.id, "kick", "Violation of rules")
                                            }
                                            className="text-red-400 hover:bg-red-900/20"
                                          >
                                            <UserX className="w-4 h-4 mr-2" />
                                            {t("Exclure", "Kick")}
                                          </DropdownMenuItem>
                                        </DropdownMenuContent>
                                      </DropdownMenu>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>

                            <TabsContent value="chat" className="space-y-4">
                              <div className="h-64 bg-muted rounded-lg p-4 overflow-y-auto">
                                <p className="text-muted-foreground text-center">
                                  {t("Surveillance du chat en temps réel", "Real-time chat monitoring")}
                                </p>
                              </div>
                            </TabsContent>

                            <TabsContent value="actions" className="space-y-4">
                              <div className="max-h-64 overflow-y-auto space-y-2">
                                {moderationActions.slice(0, 10).map((action) => (
                                  <div
                                    key={action.id}
                                    className="flex items-center justify-between p-2 bg-muted rounded"
                                  >
                                    <div className="text-sm">
                                      <span className="text-foreground">{action.action}</span>
                                      <span className="text-muted-foreground ml-2">{action.reason}</span>
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(action.timestamp).toLocaleTimeString()}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>
                          </Tabs>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
