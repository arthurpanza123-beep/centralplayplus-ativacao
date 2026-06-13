"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type ActionMenuProps = {
  trigger: ReactNode
  children: ReactNode
  align?: "start" | "end"
  label?: string
}

export function ActionMenu({
  trigger,
  children,
  align = "end",
  label = "Abrir ações",
}: ActionMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-secondary/40 text-muted-foreground transition-colors hover:border-border hover:text-foreground"
      >
        {trigger}
      </button>
      {open && (
        <div
          role="menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute z-40 mt-2 min-w-52 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-2xl shadow-black/40",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {children}
        </div>
      )}
    </div>
  )
}

export function ActionMenuItem({
  icon,
  children,
  onClick,
  variant = "default",
}: {
  icon?: ReactNode
  children: ReactNode
  onClick?: () => void
  variant?: "default" | "danger"
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors",
        variant === "danger"
          ? "text-destructive hover:bg-destructive/10"
          : "text-foreground hover:bg-accent/60",
      )}
    >
      {icon}
      {children}
    </button>
  )
}
