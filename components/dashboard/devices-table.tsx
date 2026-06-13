"use client"

import { useMemo, useState } from "react"
import {
  BarChart3,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Filter,
  Info,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  Settings2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  devices,
  type Device,
  type DeviceStatus,
  type PlaylistStatus,
} from "@/lib/devices-data"

const filters = [
  { label: "Status da playlist", icon: Filter },
  { label: "Ativado por", icon: Filter },
  { label: "Renovação automática", icon: RefreshCw },
  { label: "Plataforma", icon: Filter },
  { label: "Status", icon: Filter },
  { label: "Data", icon: Calendar },
]

const columns = [
  "#",
  "Chave do dispositivo",
  "Sistema",
  "Status",
  "Playlist",
  "Status playlist",
  "Playlist própria",
  "Observação",
  "Aplicativo",
  "País",
  "Endereço IP",
  "Ativado por",
  "",
]

function StatusBadge({ status }: { status: DeviceStatus }) {
  const map: Record<DeviceStatus, { label: string; cls: string }> = {
    Active: {
      label: "Ativo",
      cls: "bg-success/15 text-success",
    },
    Expired: {
      label: "Expirado",
      cls: "bg-destructive/15 text-destructive",
    },
    Trial: {
      label: "Teste",
      cls: "bg-primary/15 text-primary",
    },
  }
  const { label, cls } = map[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
        cls,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}

function PlaylistBadge({ status }: { status: PlaylistStatus }) {
  const map: Record<PlaylistStatus, { label: string; cls: string }> = {
    Success: { label: "Sucesso", cls: "bg-success/15 text-success" },
    Failed: { label: "Falhou", cls: "bg-destructive/15 text-destructive" },
    Pending: { label: "Pendente", cls: "bg-primary/15 text-primary" },
  }
  const { label, cls } = map[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
        cls,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}

const ROWS_PER_PAGE = 10

export function DevicesTable() {
  const [tab, setTab] = useState<"devices" | "blacklist">("devices")
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<number>>(new Set())

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return devices
    return devices.filter(
      (d) =>
        d.deviceKey.toLowerCase().includes(q) ||
        d.deviceOs.toLowerCase().includes(q) ||
        d.appName.toLowerCase().includes(q) ||
        d.ipAddress.toLowerCase().includes(q),
    )
  }, [query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE))
  const current = Math.min(page, totalPages)
  const pageRows = filtered.slice(
    (current - 1) * ROWS_PER_PAGE,
    current * ROWS_PER_PAGE,
  )

  const allChecked =
    pageRows.length > 0 && pageRows.every((d) => selected.has(d.id))

  function toggleAll() {
    const next = new Set(selected)
    if (allChecked) {
      pageRows.forEach((d) => next.delete(d.id))
    } else {
      pageRows.forEach((d) => next.add(d.id))
    }
    setSelected(next)
  }

  function toggleOne(id: number) {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  const pageNumbers = buildPageNumbers(current, totalPages)

  return (
    <div className="flex flex-col gap-5">
      {/* Tabs */}
      <div className="flex w-fit items-center gap-1 rounded-lg border border-border bg-card p-1">
        {(["devices", "blacklist"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
              tab === t
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "devices" ? "Dispositivos" : "Lista negra"}
          </button>
        ))}
      </div>

      {/* Action row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <BarChart3 className="size-4" />
            Ver estatísticas
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Informações"
          >
            <Info className="size-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="gap-2">
            <Plus className="size-4" />
            Novo dispositivo
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Configurações da tabela"
          >
            <Settings2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <Button key={f.label} variant="outline" size="sm" className="gap-2">
            <f.icon className="size-3.5 text-muted-foreground" />
            {f.label}
          </Button>
        ))}
        <div className="relative ml-auto">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder="Buscar..."
            className="h-9 w-44 rounded-lg border border-input bg-card pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 sm:w-56"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={toggleAll}
                    className="size-4 cursor-pointer accent-primary"
                    aria-label="Selecionar todos"
                  />
                </th>
                {columns.slice(1).map((c) => (
                  <th
                    key={c}
                    className="whitespace-nowrap px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.map((d) => (
                <DeviceRow
                  key={d.id}
                  device={d}
                  checked={selected.has(d.id)}
                  onToggle={() => toggleOne(d.id)}
                />
              ))}
              {pageRows.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    Nenhum dispositivo encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {filtered.length} dispositivos no total
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            disabled={current === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="size-4" />
            Anterior
          </Button>
          {pageNumbers.map((n, i) =>
            n === "..." ? (
              <span
                key={`dots-${i}`}
                className="px-2 text-sm text-muted-foreground"
              >
                ...
              </span>
            ) : (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={cn(
                  "flex size-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                  n === current
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {n}
              </button>
            ),
          )}
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            disabled={current === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Próximo
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function DeviceRow({
  device,
  checked,
  onToggle,
}: {
  device: Device
  checked: boolean
  onToggle: () => void
}) {
  return (
    <tr className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40">
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          className="size-4 cursor-pointer accent-primary"
          aria-label={`Selecionar ${device.deviceKey}`}
        />
      </td>
      <td className="px-4 py-3 text-muted-foreground">{device.id}</td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-foreground">
          {device.deviceKey}
          <Copy className="size-3 text-muted-foreground" />
        </span>
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-foreground">
        {device.deviceOs}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={device.status} />
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex max-w-[160px] items-center gap-2 rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
          <span className="truncate">{device.playlist}</span>
          <Copy className="size-3 shrink-0" />
        </span>
      </td>
      <td className="px-4 py-3">
        <PlaylistBadge status={device.playlistStatus} />
      </td>
      <td className="px-4 py-3">
        {device.ownPlaylist ? (
          <Check className="size-4 text-success" />
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </td>
      <td className="px-4 py-3 italic text-muted-foreground">
        {device.remark ?? "N/D"}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-foreground">
        {device.appName}
      </td>
      <td className="px-4 py-3 italic text-muted-foreground">
        {device.country ?? "N/D"}
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex max-w-[150px] items-center gap-2 rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
          <span className="truncate">{device.ipAddress}</span>
          <Copy className="size-3 shrink-0" />
        </span>
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
        {device.activatedBy === "Provider" ? "Provedor" : "Revendedor"}
      </td>
      <td className="px-4 py-3">
        <button
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Mais ações"
        >
          <MoreHorizontal className="size-4" />
        </button>
      </td>
    </tr>
  )
}

function buildPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | "...")[] = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) pages.push("...")
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < total - 1) pages.push("...")
  pages.push(total)
  return pages
}
