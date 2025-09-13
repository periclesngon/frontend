"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import RoleGuard from "@/components/role-guard"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Users, BookOpen, Award, Download, Filter, BarChart3 } from "lucide-react"

export default function Analytics() {
  const { t } = useLanguage()
  const [timeRange, setTimeRange] = useState("30d")
  const [currentRole, setCurrentRole] = useState<string | null>(null)

  const performanceData: any[] = []

  const levelDistribution: any[] = []

  const topCourses: any[] = []

  // Get current user role from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("managerRole")
      setCurrentRole(role)
    }
  }, [])

  // Show loading while determining role
  if (currentRole === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <RoleGuard allowedRoles={["admin"]} currentRole={currentRole}>
      <div className="min-h-screen bg-background p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("Analytiques", "Analytics")}</h1>
          <p className="text-muted-foreground">
            {t("Suivez vos performances et vos revenus", "Track your performance and revenue")}
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="border-gray-200 dark:border-gray-700 text-muted-foreground bg-background">
            <Filter className="w-4 h-4 mr-2" />
            {t("Filtres", "Filters")}
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Download className="w-4 h-4 mr-2" />
            {t("Exporter", "Export")}
          </Button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex space-x-2">
        {["7d", "30d", "90d", "1y"].map((range) => (
          <Button
            key={range}
            variant={timeRange === range ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeRange(range)}
            className={
              timeRange === range
                ? "bg-primary hover:bg-primary/90"
                : "border-gray-200 dark:border-gray-700 text-muted-foreground bg-background"
            }
          >
            {range === "7d" && t("7 jours", "7 days")}
            {range === "30d" && t("30 jours", "30 days")}
            {range === "90d" && t("90 jours", "90 days")}
            {range === "1y" && t("1 an", "1 year")}
          </Button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Étudiants totaux", "Total Students")}
            </CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-primary flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              0% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Revenus totaux", "Total Revenue")}
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0 CFA</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              0% {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Cours actifs", "Active Courses")}
            </CardTitle>
            <BookOpen className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0</div>
            <p className="text-xs text-purple-500 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              0 {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("Note moyenne", "Average Rating")}
            </CardTitle>
            <Award className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">0.0</div>
            <p className="text-xs text-yellow-500 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              0.0 {t("ce mois", "this month")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-foreground">{t("Performance mensuelle", "Monthly Performance")}</CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("Évolution des étudiants et revenus", "Student and revenue evolution")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {performanceData.length > 0 ? (
              <div className="text-foreground">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" tick={{ fill: "currentColor" }} />
                    <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: "currentColor" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-muted-foreground">
                  <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Aucune donnée de performance</p>
                  <p className="text-sm">Les données de performance apparaîtront ici une fois disponibles</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-foreground">{t("Distribution par niveau", "Level Distribution")}</CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("Répartition des étudiants par niveau", "Student distribution by level")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {levelDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={levelDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {levelDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-12">
                <div className="text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Aucune donnée de distribution</p>
                  <p className="text-sm">La distribution par niveau apparaîtra ici une fois disponible</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Courses */}
      <Card className="bg-card border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-foreground">{t("Cours les plus performants", "Top Performing Courses")}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {t("Vos cours avec le plus d'étudiants et de revenus", "Your courses with most students and revenue")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {topCourses.length > 0 ? (
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="text-foreground font-semibold">{course.title}</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-primary text-sm">
                        {course.students} {t("étudiants", "students")}
                      </span>
                      <span className="text-yellow-500 text-sm">★ {course.rating}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-500 font-semibold">{(course.revenue / 1000).toFixed(0)}k CFA</div>
                    <div className="text-muted-foreground text-sm">{t("revenus", "revenue")}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Aucun cours disponible</p>
                <p className="text-sm">Les cours les plus performants apparaîtront ici</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </RoleGuard>
  )
}