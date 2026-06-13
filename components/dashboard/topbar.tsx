"use client"

import { ChevronDown, Moon, PanelLeft } from "lucide-react"

export function Topbar({
  title,
  onToggleSidebar,
}: {
  title: string
  onToggleSidebar: () => void
}) {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-border bg-background px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Alternar menu lateral"
        >
          <PanelLeft className="size-5" />
        </button>
        <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary">
          {title}
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Alternar tema"
        >
          <Moon className="size-5" />
        </button>
        <span className="hidden text-base sm:inline" aria-hidden="true">
          🇧🇷
        </span>
        <div className="flex items-center gap-2 rounded-lg px-2 py-1.5">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            A
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <p className="text-sm font-medium text-foreground">Arthur</p>
            <p className="text-xs text-muted-foreground">
              centralplaytvsuporte@gmail.com
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
