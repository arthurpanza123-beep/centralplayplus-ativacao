"use client"

import { useMemo, useState } from "react"
import { Search, ShoppingCart, CheckCircle2, Clock, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { orders, orderStats, type OrderStatus } from "@/lib/orders-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<OrderStatus, string> = {
  Pago: "bg-success/15 text-success",
  Pendente: "bg-amber-500/15 text-amber-400",
  Cancelado: "bg-destructive/15 text-destructive",
  Reembolsado: "bg-muted text-muted-foreground",
}

const summary = [
  {
    label: "Pedidos totais",
    value: orderStats.total.toLocaleString("pt-BR"),
    icon: ShoppingCart,
  },
  {
    label: "Pagos",
    value: orderStats.paid.toLocaleString("pt-BR"),
    icon: CheckCircle2,
  },
  {
    label: "Pendentes",
    value: orderStats.pending.toLocaleString("pt-BR"),
    icon: Clock,
  },
  {
    label: "Receita",
    value: orderStats.revenue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    }),
    icon: DollarSign,
  },
]

const PER_PAGE = 10
const filters: ("Todos" | OrderStatus)[] = [
  "Todos",
  "Pago",
  "Pendente",
  "Cancelado",
  "Reembolsado",
]

export function OrdersView() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos")
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesFilter = filter === "Todos" || o.status === filter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        o.customer.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [query, filter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, totalPages)
  const rows = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Pedidos
        </h1>
        <p className="text-sm text-muted-foreground">
          Acompanhe os pedidos e pagamentos dos clientes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <s.icon className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <span className="text-xl font-semibold text-foreground">
                  {s.value}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    setFilter(f)
                    setPage(1)
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    filter === f
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage(1)
                }}
                placeholder="Buscar por cliente, e-mail ou pedido"
                className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-3 font-medium">Pedido</th>
                  <th className="px-3 py-3 font-medium">Cliente</th>
                  <th className="px-3 py-3 font-medium">Plano</th>
                  <th className="px-3 py-3 font-medium">Valor</th>
                  <th className="px-3 py-3 font-medium">Pagamento</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Data</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr
                    key={o.id}
                    className="border-b border-border/60 transition-colors hover:bg-secondary/50"
                  >
                    <td className="px-3 py-3 font-mono text-foreground">
                      {o.id}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {o.customer}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {o.email}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">
                      {o.plan}
                      <span className="text-xs text-muted-foreground/70">
                        {" "}
                        ({o.months}m)
                      </span>
                    </td>
                    <td className="px-3 py-3 font-medium text-foreground">
                      {o.amount.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">
                      {o.method}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                          statusStyles[o.status],
                        )}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">{o.date}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-3 py-10 text-center text-muted-foreground"
                    >
                      Nenhum pedido encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              Mostrando {rows.length} de {filtered.length} pedidos
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={current <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Anterior
              </Button>
              <span className="text-sm text-muted-foreground">
                {current} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={current >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Próximo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
