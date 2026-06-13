"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  MonitorSmartphone,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { deviceStats } from "@/lib/devices-data"
import { orderStats } from "@/lib/orders-data"
import {
  activationsByMonth,
  revenueByMonth,
  platformDistribution,
} from "@/lib/dashboard-data"

const stats = [
  {
    label: "Ativações totais",
    value: deviceStats.total.toLocaleString("pt-BR"),
    change: "+12,5%",
    up: true,
    icon: MonitorSmartphone,
  },
  {
    label: "Dispositivos ativos",
    value: deviceStats.active.toLocaleString("pt-BR"),
    change: "+8,2%",
    up: true,
    icon: TrendingUp,
  },
  {
    label: "Pedidos pagos",
    value: orderStats.paid.toLocaleString("pt-BR"),
    change: "+5,1%",
    up: true,
    icon: ShoppingCart,
  },
  {
    label: "Receita (pagos)",
    value: orderStats.revenue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    }),
    change: "-2,4%",
    up: false,
    icon: DollarSign,
  },
]

const activationsConfig = {
  ativacoes: { label: "Ativações", color: "var(--chart-1)" },
  expiradas: { label: "Expiradas", color: "var(--chart-4)" },
} satisfies ChartConfig

const revenueConfig = {
  receita: { label: "Receita", color: "var(--chart-2)" },
} satisfies ChartConfig

const platformConfig = {
  value: { label: "Dispositivos" },
  androidtv: { label: "Androidtv", color: "var(--chart-1)" },
  tizen: { label: "Tizen", color: "var(--chart-2)" },
  webos: { label: "Webos", color: "var(--chart-3)" },
  fire: { label: "Fire", color: "var(--chart-4)" },
  roku: { label: "Roku", color: "var(--chart-5)" },
} satisfies ChartConfig

export function OverviewView() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Visão geral das ativações, pedidos e receita.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-start justify-between gap-3 p-5">
              <div className="flex flex-col gap-2">
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
                <span className="text-2xl font-semibold text-foreground">
                  {stat.value}
                </span>
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${
                    stat.up ? "text-success" : "text-destructive"
                  }`}
                >
                  {stat.up ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowDownRight className="size-3.5" />
                  )}
                  {stat.change} vs mês anterior
                </span>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <stat.icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ativações por mês</CardTitle>
            <CardDescription>
              Novas ativações e expirações ao longo de 2026
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={activationsConfig}
              className="aspect-auto h-[280px] w-full"
            >
              <AreaChart data={activationsByMonth} margin={{ left: 4, right: 8 }}>
                <defs>
                  <linearGradient id="fillAtivacoes" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-ativacoes)"
                      stopOpacity={0.6}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-ativacoes)"
                      stopOpacity={0.05}
                    />
                  </linearGradient>
                  <linearGradient id="fillExpiradas" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-expiradas)"
                      stopOpacity={0.5}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-expiradas)"
                      stopOpacity={0.05}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} width={36} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="ativacoes"
                  type="monotone"
                  fill="url(#fillAtivacoes)"
                  stroke="var(--color-ativacoes)"
                  strokeWidth={2}
                />
                <Area
                  dataKey="expiradas"
                  type="monotone"
                  fill="url(#fillExpiradas)"
                  stroke="var(--color-expiradas)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Plataformas</CardTitle>
            <CardDescription>Distribuição de dispositivos</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={platformConfig}
              className="mx-auto aspect-square h-[240px]"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={platformDistribution}
                  dataKey="value"
                  nameKey="platform"
                  innerRadius={55}
                  strokeWidth={4}
                >
                  {platformDistribution.map((entry) => (
                    <Cell key={entry.platform} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2">
              {platformDistribution.map((p) => (
                <div key={p.platform} className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: p.fill }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {p.platform} ({p.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Receita mensal</CardTitle>
          <CardDescription>Faturamento em reais por mês</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={revenueConfig}
            className="aspect-auto h-[260px] w-full"
          >
            <BarChart data={revenueByMonth} margin={{ left: 4, right: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={52}
                tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) =>
                      Number(value).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })
                    }
                  />
                }
              />
              <Bar
                dataKey="receita"
                fill="var(--color-receita)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
