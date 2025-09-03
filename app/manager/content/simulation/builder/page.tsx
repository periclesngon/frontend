"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, CheckCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function SimulationBuilderPage() {
  const { t } = useLanguage()
  const [step, setStep] = useState<1|2>(1)
  const [showUploadAnimation, setShowUploadAnimation] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [config, setConfig] = useState({
    durationMinutes: 90,
    targetLevel: "B1",
    realMode: true,
    sections: [
      { key: "comprehension_ecrite", label: "Compréhension écrite", questions: 20, minutes: 45 },
      { key: "comprehension_orale", label: "Compréhension orale", questions: 20, minutes: 25 },
      { key: "expression_ecrite", label: "Expression écrite", questions: 1, minutes: 30 },
      { key: "expression_orale", label: "Expression orale", questions: 3, minutes: 10 },
      { key: "lexique_structure", label: "Lexique & structure", questions: 20, minutes: 20 },
    ],
  })

  const onFiles = (list: FileList) => {
    const arr = Array.from(list)
    setFiles((p) => [...p, ...arr])
    setShowUploadAnimation(true)
    setTimeout(() => setShowUploadAnimation(false), 1200)
  }

  return (
    <div className="min-h-screen p-6 bg-background">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t("Simulation TCF/TEF", "TCF/TEF Simulation")}</h1>
            <p className="text-muted-foreground">{t("Étapes: Upload → Paramétrage", "Steps: Upload → Setup")}</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Badge variant={step === 1 ? 'default' : 'outline'} className={step === 1 ? 'bg-primary text-primary-foreground' : ''}>1. {t("Upload", "Upload")}</Badge>
            <span className="text-muted-foreground">→</span>
            <Badge variant={step === 2 ? 'default' : 'outline'} className={step === 2 ? 'bg-primary text-primary-foreground' : ''}>2. {t("Paramétrage", "Setup")}</Badge>
          </div>
        </div>

        {step === 1 && (
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div
                className={`border-2 border-dashed rounded-lg text-center relative p-16 ${isDragging ? 'border-blue-500 bg-blue-500/5' : 'border-gray-200 dark:border-gray-700'}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                onDragLeave={(e) => { e.preventDefault(); setIsDragging(false) }}
                onDrop={(e) => { e.preventDefault(); setIsDragging(false); onFiles(e.dataTransfer.files) }}
              >
                {showUploadAnimation && (
                  <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center z-10 animate-pulse">
                    <div className="bg-green-500 rounded-full p-4 animate-bounce">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                  </div>
                )}
                <Upload className="w-14 h-14 mx-auto mb-3 text-foreground" />
                <div className="text-foreground text-lg mb-1">{t("Glissez-déposez vos fichiers", "Drag and drop your files")}</div>
                <div className="text-sm text-muted-foreground mb-4">PDF, DOC, MP3, WAV, MP4 (max 100MB)</div>
                <input type="file" id="sim-files" multiple className="hidden" onChange={(e) => e.target.files && onFiles(e.target.files)} />
                <Button onClick={() => document.getElementById('sim-files')?.click()} className="bg-blue-600 hover:bg-blue-700 text-white">{t("Sélectionner des fichiers", "Select files")}</Button>
                {files.length > 0 && (
                  <div className="mt-4 text-sm text-muted-foreground">{files.length} {t("fichiers sélectionnés", "files selected")}</div>
                )}
              </div>
              <div className="flex justify-end mt-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setStep(2)} disabled={files.length === 0}>{t("Continuer", "Continue")}</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="bg-card border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-foreground">{t("Paramétrage de la simulation", "Simulation setup")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-foreground">{t("Durée (minutes)", "Duration (minutes)")}</Label>
                  <Input type="number" value={config.durationMinutes} onChange={(e) => setConfig((p) => ({ ...p, durationMinutes: Number(e.target.value || 0) }))} className="bg-input border-gray-200 dark:border-gray-700 text-foreground" />
                </div>
                <div>
                  <Label className="text-foreground">{t("Niveau ciblé", "Target level")}</Label>
                  <Select value={config.targetLevel} onValueChange={(v) => setConfig((p) => ({ ...p, targetLevel: v }))}>
                    <SelectTrigger className="bg-input border-gray-200 dark:border-gray-700 text-foreground"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-card border-gray-200 dark:border-gray-700">
                      {["A1","A2","B1","B2","C1","C2"].map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 text-foreground">
                    <Checkbox checked={config.realMode} onCheckedChange={(c) => setConfig((p) => ({ ...p, realMode: Boolean(c) }))} className="border-gray-200 dark:border-gray-700" />
                    {t("Mode réel (chronométré)", "Real timed mode")}
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">{t("Sections et paramètres", "Sections and parameters")}</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {config.sections.map((s, idx) => (
                    <div key={s.key} className="p-3 rounded-md border bg-muted space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{s.label}</span>
                        <Input type="number" value={s.questions} onChange={(e) => {
                          const val = Number(e.target.value || 0)
                          setConfig((p) => ({ ...p, sections: p.sections.map((x, i) => i === idx ? { ...x, questions: val } : x) }))
                        }} className="w-24 h-8 bg-input border-gray-200 dark:border-gray-700 text-foreground" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{t("Temps (min)", "Time (min)")}</span>
                        <Input type="number" value={s.minutes} onChange={(e) => {
                          const val = Number(e.target.value || 0)
                          setConfig((p) => ({ ...p, sections: p.sections.map((x, i) => i === idx ? { ...x, minutes: val } : x) }))
                        }} className="w-24 h-8 bg-input border-gray-200 dark:border-gray-700 text-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">{t("Sauvegarder le brouillon", "Save draft")}</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}


