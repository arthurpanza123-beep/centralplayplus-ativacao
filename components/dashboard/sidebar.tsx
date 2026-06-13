"use client"

import Image from "next/image"
import {
  LayoutDashboard,
  MonitorSmartphone,
  Users,
  Palette,
  Settings,
  Send,
  MessageCircle,
  LifeBuoy,
  Megaphone,
} from "lucide-react"
import { cn } from "@/lib/utils"

const general = [
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Dispositivos", icon: MonitorSmartphone, active: true },
  { label: "Subrevendedores", icon: Users, active: false },
  { label: "Branding", icon: Palette, active: false },
  { label: "Configurações", icon: Settings, active: false },
]

const community = [
  { label: "Entrar na comunidade", icon: Megaphone },
  { label: "Telegram", icon: Send },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "Suporte", icon: LifeBuoy },
]

export function Sidebar({ open }: { open: boolean }) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-border bg-sidebar transition-transform duration-200 lg:static lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full",
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="relative size-9 overflow-hidden rounded-lg">
            <Image
              src="/brand-icon.png"
              alt="Logo Central Play Plus"
              fill
              className="object-cover"
            />
          </div>
          <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
            Central Play Plus
          </span>
        </div>

        <div className="px-5 pb-2 pt-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Centralplayplus
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-6">
          <p className="px-2 pb-2 pt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Geral
          </p>
          <ul className="flex flex-col gap-1">
            {general.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    item.active
                      ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                  )}
                  aria-current={item.active ? "page" : undefined}
                >
                  <item.icon className="size-4 shrink-0" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="px-2 pb-2 pt-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Comunidade e suporte
          </p>
          <ul className="flex flex-col gap-1">
            {community.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                >
                  <item.icon className="size-4 shrink-0" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-5 py-4 text-xs text-muted-foreground/70">
          Versão do app: 2.15.7
        </div>
      </div>
    </aside>
  )
}
