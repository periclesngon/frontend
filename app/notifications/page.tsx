"use client"

import PageShell from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { useState } from "react"
import { useLang } from "@/components/language-provider"

const SEED = [
  { id: "n1", textFr: "Nouveau live aujourd'hui 18:00", textEn: "New live today at 6 PM", unread: true },
  { id: "n2", textFr: "Votre essai gratuit expire dans 6 h", textEn: "Your free trial expires in 6h", unread: true },
  { id: "n3", textFr: "Nouveau commentaire sur votre post", textEn: "New comment on your post", unread: false },
]

export default function NotificationsPage() {
  const { lang } = useLang()
  const [items, setItems] = useState(SEED)
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en)
  const markAll = () => setItems((arr) => arr.map((i) => ({ ...i, unread: false })))

  return (
    <PageShell>
      <main className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-semibold font-[var(--font-poppins)] text-foreground">
            {t("Notifications", "Notifications")}
          </h1>
          <Button variant="outline" className="bg-card border-border hover:bg-accent" onClick={markAll}>
            {t("Tout marquer comme lu", "Mark all as read")}
          </Button>
        </div>

        <ul className="mt-4 space-y-2">
          {items.map((n) => (
            <li
              key={n.id}
              className={`flex items-center gap-2 rounded-lg border border-border bg-card p-3 text-sm transition-colors hover:bg-accent ${n.unread ? "bg-accent/50" : ""}`}
            >
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">{lang === "fr" ? n.textFr : n.textEn}</span>
              {n.unread && <span className="ml-auto h-2 w-2 rounded-full bg-[#007BFF]" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </main>
    </PageShell>
  )
}
