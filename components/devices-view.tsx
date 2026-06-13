"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ListPlus,
  MonitorSmartphone,
  MoreHorizontal,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  Search,
  Tv,
  XCircle,
} from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { ActionMenu, ActionMenuItem } from "@/components/ui/action-menu"
import { Modal } from "@/components/ui/modal"
import { cn } from "@/lib/utils"
import {
  availablePlaylists,
  devices as seedDevices,
  statusLabels,
  type Device,
  type DeviceStatus,
} from "@/lib/devices-data"

const statusStyles: Record<DeviceStatus, string> = {
  active: "border-success/30 bg-success/10 text-success",
  expiring: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  expired: "border-destructive/30 bg-destructive/10 text-destructive",
  disabled: "border-border bg-secondary/60 text-muted-foreground",
}

const statusDot: Record<DeviceStatus, string> = {
  active: "bg-success",
  expiring: "bg-amber-400",
  expired: "bg-destructive",
  disabled: "bg-muted-foreground",
}

const filters: Array<{ key: "all" | DeviceStatus; label: string }> = [
  { key: "all", label: "Todos" },
  { key: "active", label: "Ativos" },
  { key: "expiring", label: "Expirando" },
  { key: "expired", label: "Expirados" },
  { key: "disabled", label: "Desativados" },
]

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Tv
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

export function DevicesView() {
  const [devices, setDevices] = useState<Device[]>(seedDevices)
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<"all" | DeviceStatus>("all")
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Estado dos modais
  const [renameTarget, setRenameTarget] = useState<Device | null>(null)
  const [renameValue, setRenameValue] = useState("")
  const [playlistTarget, setPlaylistTarget] = useState<Device | null>(null)
  const [playlistValue, setPlaylistValue] = useState("")

  const stats = useMemo(
    () => ({
      total: devices.length,
      active: devices.filter((d) => d.status === "active").length,
      expiring: devices.filter((d) => d.status === "expiring").length,
      expired: devices.filter((d) => d.status === "expired").length,
    }),
    [devices],
  )

  const filtered = useMemo(() => {
    return devices.filter((d) => {
      const matchesFilter = filter === "all" || d.status === filter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        d.nickname.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.os.toLowerCase().includes(q) ||
        d.playlist.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [devices, query, filter])

  function copyKey(device: Device) {
    navigator.clipboard?.writeText(device.code)
    setCopiedId(device.id)
    setTimeout(() => setCopiedId((id) => (id === device.id ? null : id)), 1500)
  }

  function togglePower(device: Device) {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === device.id
          ? { ...d, status: d.status === "disabled" ? "active" : "disabled" }
          : d,
      ),
    )
  }

  function renew(device: Device) {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === device.id ? { ...d, status: "active", expiresAt: "Renovado +1 ano" } : d,
      ),
    )
  }

  function openRename(device: Device) {
    setRenameTarget(device)
    setRenameValue(device.nickname)
  }

  function confirmRename() {
    if (!renameTarget) return
    const value = renameValue.trim()
    if (value) {
      setDevices((prev) =>
        prev.map((d) => (d.id === renameTarget.id ? { ...d, nickname: value } : d)),
      )
    }
    setRenameTarget(null)
  }

  function openPlaylist(device: Device) {
    setPlaylistTarget(device)
    setPlaylistValue(device.playlist)
  }

  function confirmPlaylist() {
    if (!playlistTarget) return
    setDevices((prev) =>
      prev.map((d) =>
        d.id === playlistTarget.id ? { ...d, playlist: playlistValue } : d,
      ),
    )
    setPlaylistTarget(null)
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Meus dispositivos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gerencie ativações, listas e renovações em um só lugar.
          </p>
        </div>
        <Link
          href="/"
          className={cn(buttonVariants(), "h-11 gap-2 px-4 text-sm font-semibold")}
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
          tone="bg-destructive/15 text-destructive"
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
            placeholder="Buscar dispositivo, código ou lista"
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

      {/* Lista premium em linhas */}
      {filtered.length > 0 ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-card/40 backdrop-blur-sm">
          {filtered.map((device, i) => (
            <div
              key={device.id}
              className={cn(
                "group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-accent/30 sm:px-5",
                i !== 0 && "border-t border-border/60",
                device.status === "disabled" && "opacity-60",
              )}
            >
              {/* Ícone */}
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-border/60">
                <Tv className="size-5" aria-hidden="true" />
              </span>

              {/* Nome + código */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-semibold tracking-tight text-foreground">
                    {device.nickname}
                  </p>
                  <span
                    className={cn(
                      "hidden items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium sm:inline-flex",
                      statusStyles[device.status],
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", statusDot[device.status])} />
                    {statusLabels[device.status]}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                  <button
                    type="button"
                    onClick={() => copyKey(device)}
                    className="inline-flex items-center gap-1 font-mono tracking-widest transition-colors hover:text-foreground"
                    title="Copiar chave"
                  >
                    {copiedId === device.id ? (
                      <Check className="size-3 text-success" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                    {device.code}
                  </button>
                  <span className="text-border">•</span>
                  <span>{device.os}</span>
                  <span className="text-border">•</span>
                  <span className="inline-flex items-center gap-1">
                    <ListPlus className="size-3" />
                    {device.playlist}
                  </span>
                </div>
              </div>

              {/* Expira (desktop) */}
              <div className="hidden text-right md:block">
                <p className="text-xs text-muted-foreground">Expira em</p>
                <p className="mt-0.5 text-sm text-foreground">{device.expiresAt}</p>
              </div>

              {/* Menu de ações */}
              <ActionMenu trigger={<MoreHorizontal className="size-4" />}>
                <ActionMenuItem
                  icon={<Copy className="size-4" />}
                  onClick={() => copyKey(device)}
                >
                  Copiar chave
                </ActionMenuItem>
                <ActionMenuItem
                  icon={<ListPlus className="size-4" />}
                  onClick={() => openPlaylist(device)}
                >
                  Conectar nova lista
                </ActionMenuItem>
                <ActionMenuItem
                  icon={<Pencil className="size-4" />}
                  onClick={() => openRename(device)}
                >
                  Renomear
                </ActionMenuItem>
                <ActionMenuItem
                  icon={<RefreshCw className="size-4" />}
                  onClick={() => renew(device)}
                >
                  Renovar assinatura
                </ActionMenuItem>
                <div className="my-1 h-px bg-border" />
                <ActionMenuItem
                  icon={<Power className="size-4" />}
                  onClick={() => togglePower(device)}
                  variant={device.status === "disabled" ? "default" : "danger"}
                >
                  {device.status === "disabled" ? "Reativar dispositivo" : "Desativar dispositivo"}
                </ActionMenuItem>
              </ActionMenu>
            </div>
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

      {/* Modal: renomear */}
      <Modal
        open={renameTarget !== null}
        onClose={() => setRenameTarget(null)}
        title="Renomear dispositivo"
        description="Defina um apelido para identificar este dispositivo."
      >
        <label className="text-sm font-medium text-foreground" htmlFor="rename-input">
          Apelido
        </label>
        <input
          id="rename-input"
          type="text"
          value={renameValue}
          onChange={(e) => setRenameValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && confirmRename()}
          autoFocus
          className="mt-1.5 h-11 w-full rounded-xl border border-input bg-secondary/40 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setRenameTarget(null)}
            className="h-10 rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={confirmRename}
            className={cn(buttonVariants(), "h-10 px-4 text-sm font-semibold")}
          >
            Salvar
          </button>
        </div>
      </Modal>

      {/* Modal: conectar nova lista */}
      <Modal
        open={playlistTarget !== null}
        onClose={() => setPlaylistTarget(null)}
        title="Conectar nova lista"
        description={
          playlistTarget
            ? `Selecione a lista que será carregada em ${playlistTarget.nickname}.`
            : undefined
        }
      >
        <div className="space-y-2">
          {availablePlaylists.map((pl) => {
            const selected = playlistValue === pl
            return (
              <button
                key={pl}
                type="button"
                onClick={() => setPlaylistValue(pl)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                  selected
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border/70 bg-secondary/30 text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <ListPlus className="size-4" />
                  {pl}
                </span>
                {selected && <Check className="size-4 text-primary" />}
              </button>
            )
          })}
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setPlaylistTarget(null)}
            className="h-10 rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={confirmPlaylist}
            className={cn(buttonVariants(), "h-10 px-4 text-sm font-semibold")}
          >
            Conectar lista
          </button>
        </div>
      </Modal>
    </main>
  )
}
