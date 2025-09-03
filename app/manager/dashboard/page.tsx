"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { BookOpen, Video, Users, Star, Award, Crown, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface ManagerRole {
  role: "junior" | "content" | "senior"
  name: string
  permissions: {
    createCourses: boolean
    createTests: boolean
    createTestCorrections: boolean
    hostLiveSessions: boolean
    moderateContent: boolean
    manageUsers: boolean
    viewAnalytics: boolean
  }
}

export default function ManagerDashboard() {
  const { t } = useLanguage()
  const [currentManager, setCurrentManager] = useState<ManagerRole | null>(null)
  const [stats, setStats] = useState({
    coursesCreated: 12,
    testsCreated: 28,
    liveSessionsHosted: 45,
    studentsManaged: 2847,
    averageRating: 4.9,
    totalRevenue: 1250000,
    monthlyGrowth: 18.5,
  })

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const roleParam = urlParams.get("role") || localStorage.getItem("managerRole") || "content"

    const mockManagers = {
      junior: {
        role: "junior" as const,
        name: "Marie Dubois",
        permissions: {
          createCourses: true,
          createTests: true,
          createTestCorrections: true,
          hostLiveSessions: true,
          moderateContent: false,
          manageUsers: false,
          viewAnalytics: false,
        },
      },
      content: {
        role: "content" as const,
        name: "Julien Martin",
        permissions: {
          createCourses: true,
          createTests: true,
          createTestCorrections: true,
          hostLiveSessions: true,
          moderateContent: true,
          manageUsers: false,
          viewAnalytics: true,
        },
      },
      senior: {
        role: "senior" as const,
        name: "Aïcha Benali",
        permissions: {
          createCourses: true,
          createTests: true,
          createTestCorrections: true,
          hostLiveSessions: true,
          moderateContent: true,
          manageUsers: true,
          viewAnalytics: true,
        },
      },
    }

    setCurrentManager(mockManagers[roleParam as keyof typeof mockManagers] || mockManagers.content)
  }, [])

  const getRoleInfo = (role: string) => {
    switch (role) {
      case "senior":
        return {
          label: t("manager.role.senior", "Senior Manager"),
          icon: Crown,
          color: "from-purple-500 to-pink-600",
          bgColor: "bg-purple-500/10",
          textColor: "text-purple-400",
        }
      case "content":
        return {
          label: t("manager.role.content", "Content Manager"),
          icon: BookOpen,
          color: "from-blue-500 to-cyan-600",
          bgColor: "bg-blue-500/10",
          textColor: "text-blue-400",
        }
      case "junior":
        return {
          label: t("manager.role.junior", "Junior Manager"),
          icon: User,
          color: "from-green-500 to-emerald-600",
          bgColor: "bg-green-500/10",
          textColor: "text-green-400",
        }
      default:
        return {
          label: t("manager.title", "Manager"),
          icon: User,
          color: "from-muted to-muted-foreground",
          bgColor: "bg-muted/10",
          textColor: "text-muted-foreground",
        }
    }
  }

  const recentActivity = [
    {
      type: "course",
      title: t("manager.dashboard.recentActivity", "New course published"),
      description: t("Grammaire B2 - Les temps composés", "B2 Grammar - Compound tenses"),
      time: "2h",
      icon: BookOpen,
      color: "text-blue-400",
    },
    {
      type: "session",
      title: t("Session live programmée", "Live session scheduled"),
      description: t("Conversation A2 - 25 janvier 14h", "A2 Conversation - January 25 2pm"),
      time: "4h",
      icon: Video,
      color: "text-purple-400",
    },
    {
      type: "student",
      title: t("Nouveau étudiant inscrit", "New student enrolled"),
      description: t("Marie Dubois - Plan Premium", "Marie Dubois - Premium Plan"),
      time: "6h",
      icon: Users,
      color: "text-green-400",
    },
    {
      type: "rating",
      title: t("Nouvelle évaluation", "New rating received"),
      description: t("5 étoiles pour le cours de vocabulaire", "5 stars for vocabulary course"),
      time: "1j",
      icon: Star,
      color: "text-yellow-400",
    },
  ]

  const upcomingSessions = [
    {
      id: 1,
      title: t("Conversation libre A2", "Free conversation A2"),
      date: "2024-01-25",
      time: "14:00",
      duration: 60,
      participants: 28,
      maxParticipants: 30,
    },
    {
      id: 2,
      title: t("Grammaire B1 - Subjonctif", "B1 Grammar - Subjunctive"),
      date: "2024-01-26",
      time: "16:00",
      duration: 90,
      participants: 15,
      maxParticipants: 25,
    },
    {
      id: 3,
      title: t("Préparation TCF", "TCF Preparation"),
      date: "2024-01-27",
      time: "10:00",
      duration: 120,
      participants: 22,
      maxParticipants: 30,
    },
  ]

  const topCourses = [
    {
      id: 1,
      title: t("Grammaire française B2", "French Grammar B2"),
      students: 456,
      rating: 4.9,
      revenue: 342000,
      growth: 12,
    },
    {
      id: 2,
      title: t("Conversation quotidienne A2", "Daily Conversation A2"),
      students: 328,
      rating: 4.7,
      revenue: 246000,
      growth: 8,
    },
    {
      id: 3,
      title: t("Préparation TCF complet", "Complete TCF Preparation"),
      students: 234,
      rating: 4.8,
      revenue: 351000,
      growth: 15,
    },
  ]

  if (!currentManager) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">{t("common.loading", "Loading...")}</div>
      </div>
    )
  }

  const roleInfo = getRoleInfo(currentManager.role)
  const RoleIcon = roleInfo.icon

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className={cn("bg-gradient-to-r rounded-2xl p-6 text-white", roleInfo.color)}>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <RoleIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {t("manager.dashboard.welcome", "Welcome")}, {currentManager.name}
                  </h2>
                  <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-sm">
                    {roleInfo.label}
                  </Badge>
                </div>
              </div>
              <p className="text-white/80">
                {t("manager.dashboard.subtitle", "Manage your courses, sessions and students in one place")}
              </p>
            </div>
            <div className="hidden md:block">
              <Award className="w-16 h-16 text-white/60" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{t("manager.stats.coursesCreated", "Courses Created")}</p>
                <p className="text-2xl font-bold text-foreground">{stats.coursesCreated}</p>
                <p className="text-green-400 text-sm">
                  +{stats.monthlyGrowth}% {t("manager.stats.thisMonth", "this month")}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{t("manager.stats.testsCreated", "Tests Created")}</p>
                <p className="text-2xl font-bold text-foreground">{stats.testsCreated}</p>
                <p className="text-green-400 text-sm">+15% {t("manager.stats.thisMonth", "this month")}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{t("manager.stats.liveSessions", "Live Sessions")}</p>
                <p className="text-2xl font-bold text-foreground">{stats.liveSessionsHosted}</p>
                <p className="text-green-400 text-sm">+8% {t("manager.stats.thisMonth", "this month")}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Video className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{t("manager.students.title", "Students")}</p>
                <p className="text-2xl font-bold text-foreground">{stats.studentsManaged.toLocaleString()}</p>
                <p className="text-green-400 text-sm">
                  +{stats.monthlyGrowth}% {t("manager.stats.thisMonth", "this month")}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              {t("manager.dashboard.recentActivity", "Recent Activity")}
            </h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const ActivityIcon = activity.icon
                return (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        activity.type === "course"
                          ? "bg-blue-500/10"
                          : activity.type === "session"
                            ? "bg-purple-500/10"
                            : activity.type === "student"
                              ? "bg-green-500/10"
                              : "bg-yellow-500/10",
                      )}
                    >
                      <ActivityIcon className={cn("w-5 h-5", activity.color)} />
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground font-medium">{activity.title}</p>
                      <p className="text-muted-foreground text-sm">{activity.description}</p>
                    </div>
                    <span className="text-muted-foreground text-sm">{activity.time}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              {t("manager.dashboard.quickActions", "Quick Actions")}
            </h3>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg flex items-center space-x-3 transition-colors">
                <BookOpen className="w-5 h-5" />
                <span>{t("manager.dashboard.createCourse", "Create Course")}</span>
              </button>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg flex items-center space-x-3 transition-colors">
                <Video className="w-5 h-5" />
                <span>{t("manager.dashboard.scheduleSession", "Schedule Session")}</span>
              </button>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg flex items-center space-x-3 transition-colors">
                <Award className="w-5 h-5" />
                <span>{t("manager.dashboard.createTest", "Create Test")}</span>
              </button>
              <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white p-3 rounded-lg flex items-center space-x-3 transition-colors">
                <Users className="w-5 h-5" />
                <span>{t("manager.dashboard.viewStudents", "View Students")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sessions and Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Sessions */}
          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              {t("manager.dashboard.upcomingSessions", "Upcoming Sessions")}
            </h3>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-foreground font-medium">{session.title}</h4>
                    <span className="text-muted-foreground text-sm">{session.time}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{session.date}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">
                      {session.participants}/{session.maxParticipants}{" "}
                      {t("manager.dashboard.participants", "participants")}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      {session.duration} {t("manager.dashboard.minutes", "min")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Courses */}
          <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              {t("manager.dashboard.topCourses", "Top Courses")}
            </h3>
            <div className="space-y-4">
              {topCourses.map((course) => (
                <div key={course.id} className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-foreground font-medium">{course.title}</h4>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-muted-foreground text-sm">{course.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm">
                      {course.students} {t("manager.dashboard.students", "students")}
                    </span>
                    <span className="text-green-400 text-sm">+{course.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            {t("manager.dashboard.performanceOverview", "Performance Overview")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-8 h-8 text-blue-400" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stats.averageRating}</p>
              <p className="text-muted-foreground text-sm">{t("manager.stats.averageRating", "Average Rating")}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stats.studentsManaged.toLocaleString()}</p>
              <p className="text-muted-foreground text-sm">{t("manager.stats.activeStudents", "Active Students")}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stats.monthlyGrowth}%</p>
              <p className="text-muted-foreground text-sm">{t("manager.stats.monthlyGrowth", "Monthly Growth")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
