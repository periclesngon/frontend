"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/language-provider"
import { Volume2, Play, Pause, Upload, ArrowLeft, Plus, Trash2 } from "lucide-react"

export default function AudioSimulatorPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()
  const basePath = pathname.startsWith("/admin") ? "/admin" : "/manager"

  const [audioFiles, setAudioFiles] = useState<File[]>([])
  const [isPlaying, setIsPlaying] = useState<string | null>(null)
  const [simulatorConfig, setSimulatorConfig] = useState({
    title: "",
    description: "",
    level: "",
    category: "",
    duration: 0,
    questions: []
  })

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    const audioFiles = files.filter(file => file.type.startsWith('audio/'))
    setAudioFiles(prev => [...prev, ...audioFiles])
  }

  const removeFile = (index: number) => {
    setAudioFiles(prev => prev.filter((_, i) => i !== index))
  }

  const togglePlay = (file: File) => {
    const fileId = file.name + file.size
    if (isPlaying === fileId) {
      setIsPlaying(null)
    } else {
      setIsPlaying(fileId)
    }
  }

  return (
    <div className="min-h-screen p-6 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.back()}
              className="border-gray-200 dark:border-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t("Retour", "Back")}
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                <Volume2 className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{t("Simulateur Audio", "Audio Simulator")}</h1>
                <p className="text-muted-foreground">{t("Créer des exercices audio interactifs", "Create interactive audio exercises")}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Configuration */}
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-foreground">{t("Configuration", "Configuration")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-foreground">{t("Titre", "Title")}</Label>
                <Input
                  value={simulatorConfig.title}
                  onChange={(e) => setSimulatorConfig(prev => ({ ...prev, title: e.target.value }))}
                  placeholder={t("Titre de l'exercice audio", "Audio exercise title")}
                  className="bg-input border-gray-200 dark:border-gray-700 text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">{t("Description", "Description")}</Label>
                <Textarea
                  value={simulatorConfig.description}
                  onChange={(e) => setSimulatorConfig(prev => ({ ...prev, description: e.target.value }))}
                  placeholder={t("Description de l'exercice", "Exercise description")}
                  className="bg-input border-gray-200 dark:border-gray-700 text-foreground"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">{t("Niveau", "Level")}</Label>
                  <Select
                    value={simulatorConfig.level}
                    onValueChange={(value) => setSimulatorConfig(prev => ({ ...prev, level: value }))}
                  >
                    <SelectTrigger className="bg-input border-gray-200 dark:border-gray-700 text-foreground">
                      <SelectValue placeholder={t("Sélectionner un niveau", "Select a level")} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                      <SelectItem value="A1" className="text-foreground hover:bg-muted">A1</SelectItem>
                      <SelectItem value="A2" className="text-foreground hover:bg-muted">A2</SelectItem>
                      <SelectItem value="B1" className="text-foreground hover:bg-muted">B1</SelectItem>
                      <SelectItem value="B2" className="text-foreground hover:bg-muted">B2</SelectItem>
                      <SelectItem value="C1" className="text-foreground hover:bg-muted">C1</SelectItem>
                      <SelectItem value="C2" className="text-foreground hover:bg-muted">C2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">{t("Catégorie", "Category")}</Label>
                  <Select
                    value={simulatorConfig.category}
                    onValueChange={(value) => setSimulatorConfig(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="bg-input border-gray-200 dark:border-gray-700 text-foreground">
                      <SelectValue placeholder={t("Sélectionner une catégorie", "Select a category")} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                      <SelectItem value="Compréhension orale" className="text-foreground hover:bg-muted">
                        {t("Compréhension orale", "Listening Comprehension")}
                      </SelectItem>
                      <SelectItem value="Expression orale" className="text-foreground hover:bg-muted">
                        {t("Expression orale", "Oral Expression")}
                      </SelectItem>
                      <SelectItem value="Prononciation" className="text-foreground hover:bg-muted">
                        {t("Prononciation", "Pronunciation")}
                      </SelectItem>
                      <SelectItem value="Dialogue" className="text-foreground hover:bg-muted">
                        {t("Dialogue", "Dialogue")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audio Files */}
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-foreground">{t("Fichiers Audio", "Audio Files")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">
                  {t("Glissez-déposez vos fichiers audio ici", "Drag and drop your audio files here")}
                </p>
                <input
                  type="file"
                  accept="audio/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="audio-upload"
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('audio-upload')?.click()}
                  className="border-gray-200 dark:border-gray-700"
                >
                  {t("Sélectionner des fichiers", "Select files")}
                </Button>
              </div>

              {audioFiles.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">{t("Fichiers sélectionnés", "Selected files")}</h4>
                  {audioFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Volume2 className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-foreground">{file.name}</span>
                        <span className="text-xs text-muted-foreground">
                          ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => togglePlay(file)}
                          className="border-gray-200 dark:border-gray-700"
                        >
                          {isPlaying === file.name + file.size ? (
                            <Pause className="w-3 h-3" />
                          ) : (
                            <Play className="w-3 h-3" />
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeFile(index)}
                          className="border-red-200 dark:border-red-700 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="border-gray-200 dark:border-gray-700"
          >
            {t("Annuler", "Cancel")}
          </Button>
          <Button
            onClick={() => {
              // Handle save logic here
              console.log("Saving audio simulator:", simulatorConfig, audioFiles)
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
            disabled={!simulatorConfig.title || audioFiles.length === 0}
          >
            {t("Créer le simulateur", "Create simulator")}
          </Button>
        </div>
      </div>
    </div>
  )
}
