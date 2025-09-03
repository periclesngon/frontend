"use client"

import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Bell, 
  MessageCircle, 
  Users, 
  Search, 
  Send, 
  MoreHorizontal, 
  Phone, 
  Video, 
  Star,
  Crown,
  Shield,
  UserCheck,
  Clock,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react"
import { useState } from "react"
import { useLang } from "@/components/language-provider"

// Données mockées pour les notifications système
const SYSTEM_NOTIFICATIONS = [
  { 
    id: "n1", 
    type: "live",
    textFr: "Nouveau live aujourd'hui 18:00", 
    textEn: "New live today at 6 PM", 
    unread: true,
    time: "2 min",
    icon: "🎥"
  },
  { 
    id: "n2", 
    type: "trial",
    textFr: "Votre essai gratuit expire dans 6 h", 
    textEn: "Your free trial expires in 6h", 
    unread: true,
    time: "1h",
    icon: "⏰"
  },
  { 
    id: "n3", 
    type: "comment",
    textFr: "Nouveau commentaire sur votre post", 
    textEn: "New comment on your post", 
    unread: false,
    time: "3h",
    icon: "💬"
  },
  { 
    id: "n4", 
    type: "achievement",
    textFr: "Félicitations ! Vous avez débloqué le niveau B2", 
    textEn: "Congratulations! You've unlocked B2 level", 
    unread: false,
    time: "1j",
    icon: "🏆"
  },
  { 
    id: "n5", 
    type: "reminder",
    textFr: "Rappel : Session de grammaire demain à 15h", 
    textEn: "Reminder: Grammar session tomorrow at 3 PM", 
    unread: false,
    time: "2j",
    icon: "📅"
  }
]

// Données mockées pour les contacts/encadreurs
const CONTACTS = [
  { 
    id: "c1", 
    name: "Aïcha Dubois", 
    role: "Manager", 
    online: true, 
    lastMessage: "Bonjour ! Comment puis-je vous aider ?",
    lastMessageTime: "2 min",
    unreadCount: 2,
    rating: 4.9,
    subjects: ["Grammaire", "Expression Orale"],
    avatar: "AD"
  },
  { 
    id: "c2", 
    name: "Julien Martin", 
    role: "Manager", 
    online: true, 
    lastMessage: "Parfait pour la session de demain",
    lastMessageTime: "1h",
    unreadCount: 0,
    rating: 4.8,
    subjects: ["Vocabulaire", "Compréhension"],
    avatar: "JM"
  },
  { 
    id: "c3", 
    name: "Marie Laurent", 
    role: "Admin", 
    online: false, 
    lastMessage: "Votre progression est excellente",
    lastMessageTime: "3h",
    unreadCount: 1,
    rating: 5.0,
    subjects: ["TCF/TEF", "Exam Prep"],
    avatar: "ML"
  },
  { 
    id: "c4", 
    name: "Pierre Dubois", 
    role: "Manager", 
    online: true, 
    lastMessage: "À bientôt pour la prochaine leçon",
    lastMessageTime: "1j",
    unreadCount: 0,
    rating: 4.7,
    subjects: ["Expression Écrite", "Culture"],
    avatar: "PD"
  }
]

// Messages mockés pour le chat
const CHAT_MESSAGES = [
  { id: "m1", sender: "Aïcha Dubois", message: "Bonjour ! Comment puis-je vous aider aujourd'hui ?", time: "14:30", isInstructor: true },
  { id: "m2", sender: "Vous", message: "Bonjour Aïcha ! J'aimerais réviser la conjugaison du subjonctif", time: "14:32", isInstructor: false },
  { id: "m3", sender: "Aïcha Dubois", message: "Excellente idée ! Le subjonctif est effectivement un point important. Voulez-vous qu'on commence par les verbes du 1er groupe ?", time: "14:33", isInstructor: true },
  { id: "m4", sender: "Vous", message: "Oui, parfait ! C'est ce qui me pose le plus de difficultés", time: "14:35", isInstructor: false },
  { id: "m5", sender: "Aïcha Dubois", message: "Je comprends ! C'est très courant. Je vais préparer quelques exercices spécifiques pour vous", time: "14:36", isInstructor: true }
]

export default function NotificationsPage() {
  const { lang } = useLang()
  const [activeTab, setActiveTab] = useState("notifications")
  const [selectedContact, setSelectedContact] = useState(CONTACTS[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [notifications, setNotifications] = useState(SYSTEM_NOTIFICATIONS)
  
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })))
  }

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n))
  }

  const sendMessage = () => {
    if (messageInput.trim()) {
      // Ici on ajouterait la logique pour envoyer le message
      setMessageInput("")
    }
  }

  const filteredContacts = CONTACTS.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "live": return "🎥"
      case "trial": return "⏰"
      case "comment": return "💬"
      case "achievement": return "🏆"
      case "reminder": return "📅"
      default: return "🔔"
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "live": return "bg-red-500"
      case "trial": return "bg-orange-500"
      case "comment": return "bg-blue-500"
      case "achievement": return "bg-yellow-500"
      case "reminder": return "bg-green-500"
      default: return "bg-gray-500"
    }
  }

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-[var(--font-poppins)] text-foreground">
              {t("Centre de Communication", "Communication Center")}
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
              {t("Notifications, messages et contacts en un seul endroit", "Notifications, messages and contacts in one place")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-card border-gray-200 dark:border-gray-700 hover:bg-accent">
              <Bell className="h-4 w-4 mr-2" />
              {t("Paramètres", "Settings")}
            </Button>
            <Button 
              variant="outline" 
              className="bg-card border-gray-200 dark:border-gray-700 hover:bg-accent"
              onClick={markAllAsRead}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              {t("Tout marquer comme lu", "Mark all as read")}
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              {t("Notifications", "Notifications")}
              {notifications.filter(n => n.unread).length > 0 && (
                <Badge className="ml-2 bg-red-500 text-white text-xs">
                  {notifications.filter(n => n.unread).length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="contacts" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t("Contacts", "Contacts")}
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              {t("Chat", "Chat")}
            </TabsTrigger>
          </TabsList>

          {/* Onglet Notifications */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="grid gap-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-6 hover:shadow-lg transition-all duration-200 cursor-pointer ${
                    notification.unread ? "bg-accent/30 border-blue-300 dark:border-blue-600" : ""
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full ${getNotificationColor(notification.type)} flex items-center justify-center text-white text-xl`}>
                      {notification.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-foreground font-medium">
                          {lang === "fr" ? notification.textFr : notification.textEn}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{notification.time}</span>
                          {notification.unread && (
                            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs border-gray-200 dark:border-gray-700">
                          {notification.type === "live" ? t("Live", "Live") :
                           notification.type === "trial" ? t("Essai", "Trial") :
                           notification.type === "comment" ? t("Commentaire", "Comment") :
                           notification.type === "achievement" ? t("Succès", "Achievement") :
                           notification.type === "reminder" ? t("Rappel", "Reminder") : t("Système", "System")}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Onglet Contacts */}
          <TabsContent value="contacts" className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("Rechercher un contact...", "Search a contact...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                className="bg-card border-gray-200 dark:border-gray-700 hover:bg-accent"
                onClick={() => setActiveTab("chat")}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                {t("Nouveau chat", "New chat")}
              </Button>
            </div>

            <div className="grid gap-4">
              {filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  className={`group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-card p-6 hover:shadow-lg transition-all duration-200 cursor-pointer ${
                    selectedContact?.id === contact.id ? "border-blue-300 dark:border-blue-600 bg-blue-50/50 dark:bg-blue-950/20" : ""
                  }`}
                  onClick={() => setSelectedContact(contact)}
                >
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-xl">
                        {contact.avatar}
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${contact.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg text-foreground">{contact.name}</h3>
                          <Badge variant="outline" className="text-xs border-blue-300 text-blue-700 dark:text-blue-300">
                            {contact.role}
                          </Badge>
                          {contact.role === "Admin" && (
                            <Crown className="h-4 w-4 text-yellow-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-sm text-muted-foreground">{contact.rating}</span>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedContact(contact)
                              setActiveTab("chat")
                            }}
                          >
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {contact.subjects.map((subject, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs border-gray-200 dark:border-gray-700 text-muted-foreground">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate max-w-xs">
                          {contact.lastMessage}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{contact.lastMessageTime}</span>
                          {contact.unreadCount > 0 && (
                            <Badge className="bg-blue-500 text-white text-xs">
                              {contact.unreadCount}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Onglet Chat */}
          <TabsContent value="chat" className="space-y-6">
            {selectedContact ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Liste des contacts (sidebar) */}
                <div className="lg:col-span-1 space-y-4">
                  <h3 className="font-semibold text-lg text-foreground mb-4">
                    {t("Contacts", "Contacts")}
                  </h3>
                  <div className="space-y-2">
                    {CONTACTS.map((contact) => (
                      <div
                        key={contact.id}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedContact?.id === contact.id 
                            ? "bg-blue-100 dark:bg-blue-900/20 border border-blue-300 dark:border-blue-600" 
                            : "hover:bg-accent"
                        }`}
                        onClick={() => setSelectedContact(contact)}
                      >
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                            {contact.avatar}
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${contact.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate">{contact.name}</h4>
                          <p className="text-xs text-muted-foreground truncate">{contact.role}</p>
                        </div>
                        {contact.unreadCount > 0 && (
                          <Badge className="bg-blue-500 text-white text-xs">
                            {contact.unreadCount}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Zone de chat */}
                <div className="lg:col-span-2">
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl bg-card overflow-hidden">
                    {/* En-tête du chat */}
                    <div className="bg-muted/50 p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                            {selectedContact.avatar}
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{selectedContact.name}</h3>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs border-blue-300 text-blue-700 dark:text-blue-300">
                                {selectedContact.role}
                              </Badge>
                              <div className={`w-2 h-2 rounded-full ${selectedContact.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                              <span className="text-xs text-muted-foreground">
                                {selectedContact.online ? t("En ligne", "Online") : t("Hors ligne", "Offline")}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Video className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="h-96 overflow-y-auto p-4 space-y-4">
                      {CHAT_MESSAGES.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.isInstructor ? 'justify-start' : 'justify-end'}`}
                        >
                          <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                            message.isInstructor 
                              ? 'bg-muted text-foreground' 
                              : 'bg-blue-500 text-white'
                          }`}>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">
                                {message.isInstructor ? selectedContact.name : t("Vous", "You")}
                              </span>
                              <span className="text-xs opacity-70">{message.time}</span>
                            </div>
                            <p className="text-sm">{message.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Zone de saisie */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder={t("Tapez votre message...", "Type your message...")}
                          value={messageInput}
                          onChange={(e) => setMessageInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                          className="flex-1"
                        />
                        <Button onClick={sendMessage} className="bg-blue-500 hover:bg-blue-600">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {t("Aucun contact sélectionné", "No contact selected")}
                </h3>
                <p className="text-muted-foreground">
                  {t("Sélectionnez un contact pour commencer à discuter", "Select a contact to start chatting")}
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </PageShell>
  )
}
