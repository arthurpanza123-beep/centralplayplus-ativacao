"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Activity,
  CheckCircle2,
  Clock,
  MonitorSmartphone,
  Plus,
  Search,
  Tv,
  XCircle,
} from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  devices as allDevices,
  statusLabels,
  type Device,
  type DeviceStatus,
} from "@/lib/devices-data"

const statusStyles: Record<DeviceStatus, string> = {
  active: "border-success/30 bg-success/10 text-success",
  expiring: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  expired: "border-destructive/30 bg-destructive/10 text-destructive-foreground",
}

const statusDot: Record<DeviceStatus, string> = {
  active: "bg-success",
  expiring: "bg-amber-400",
  expired: "bg-destructive",
}

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Activity
  label: string
  value: number
  tone: string
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/70 p-4 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={cn("flex size-8 items-center justify-center rounded-lg", tone)}>
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{value}</p>
    </div>
  )
}

function DeviceCard({ device }: { device: Device }) {
  return (
    <div className="group rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-sm transition-colors hover:border-primary/40">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-border/60">
            <Tv className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold tracking-tight text-foreground">
              {device.nickname}
            </p>
            <p className="font-mono text-xs tracking-widest text-muted-foreground">
              {device.code}
            </p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
            statusStyles[device.status],
          )}
        >
          <span className={cn("size-1.5 rounded-full", statusDot[device.status])} />
          {statusLabels[device.status]}
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Sistema</dt>
          <dd className="mt-0.5 text-foreground">{device.os}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Aplicativo</dt>
          <dd className="mt-0.5 text-foreground">{device.app}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Expira em</dt>
          <dd className="mt-0.5 text-foreground">{device.expiresAt}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Visto</dt>
          <dd className="mt-0.5 text-foreground">{device.lastSeen}</dd>
        </div>
      </dl>
    </div>
  )
}

const filters: Array<{ key: "all" | DeviceStatus; label: string }> = [
  { key: "all", label: "Todos" },
  { key: "active", label: "Ativos" },
  { key: "expiring", label: "Expirando" },
  { key: "expired", label: "Expirados" },
]

export function DevicesView() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<"all" | DeviceStatus>("all")

  const stats = useMemo(
    () => ({
      total: allDevices.length,
      active: allDevices.filter((d) => d.status === "active").length,
      expiring: allDevices.filter((d) => d.status === "expiring").length,
      expired: allDevices.filter((d) => d.status === "expired").length,
    }),
    [],
  )

  const filtered = useMemo(() => {
    return allDevices.filter((d) => {
      const matchesFilter = filter === "all" || d.status === filter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        d.nickname.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.os.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [query, filter])

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Meus dispositivos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Acompanhe os dispositivos ativados na sua conta.
          </p>
        </div>
        <Link
          href="/"
          className={cn(
            buttonVariants(),
            "h-11 gap-2 px-4 text-sm font-semibold",
          )}
        >
          <Plus className="size-4" aria-hidden="true" />
          Ativar dispositivo
        </Link>
      </div>

      {/* Resumo */}
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          icon={MonitorSmartphone}
          label="Total"
          value={stats.total}
          tone="bg-accent text-accent-foreground"
        />
        <StatCard
          icon={CheckCircle2}
          label="Ativos"
          value={stats.active}
          tone="bg-success/15 text-success"
        />
        <StatCard
          icon={Clock}
          label="Expirando"
          value={stats.expiring}
          tone="bg-amber-400/15 text-amber-300"
        />
        <StatCard
          icon={XCircle}
          label="Expirados"
          value={stats.expired}
          tone="bg-destructive/15 text-destructive-foreground"
        />
      </div>

      {/* Busca + filtros */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, código ou sistema"
            className="h-11 w-full rounded-xl border border-input bg-secondary/40 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-border/70 bg-secondary/40 p-1">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                "whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                filter === key
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 px-6 py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary/60 text-muted-foreground">
            <MonitorSmartphone className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-4 font-medium text-foreground">Nenhum dispositivo encontrado</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Ajuste a busca ou ative um novo dispositivo.
          </p>
        </div>
      )}
    </main>
  )
}
