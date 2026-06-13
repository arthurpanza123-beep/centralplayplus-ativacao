export type OrderStatus = "Pago" | "Pendente" | "Cancelado" | "Reembolsado"

export type Order = {
  id: string
  customer: string
  email: string
  plan: string
  months: number
  amount: number
  method: "Pix" | "Cartão" | "Boleto"
  status: OrderStatus
  date: string
}

const firstNames = [
  "Lucas",
  "Mariana",
  "Pedro",
  "Ana",
  "Rafael",
  "Juliana",
  "Bruno",
  "Carla",
  "Felipe",
  "Beatriz",
  "Gabriel",
  "Larissa",
  "Thiago",
  "Camila",
  "Diego",
  "Patrícia",
]
const lastNames = [
  "Silva",
  "Santos",
  "Oliveira",
  "Souza",
  "Costa",
  "Pereira",
  "Almeida",
  "Ferreira",
  "Rodrigues",
  "Lima",
  "Gomes",
  "Martins",
]
const plans = ["Mensal", "Trimestral", "Semestral", "Anual"]
const methods: Order["method"][] = ["Pix", "Cartão", "Boleto"]
const planMonths: Record<string, number> = {
  Mensal: 1,
  Trimestral: 3,
  Semestral: 6,
  Anual: 12,
}
const pricePerMonth = 29.9

function pad(n: number, len: number) {
  return String(n).padStart(len, "0")
}

export const orders: Order[] = Array.from({ length: 64 }, (_, i) => {
  const seed = i + 1
  const first = firstNames[seed % firstNames.length]
  const last = lastNames[(seed * 3) % lastNames.length]
  const plan = plans[seed % plans.length]
  const months = planMonths[plan]
  const statusRoll = seed % 9
  const status: OrderStatus =
    statusRoll === 0
      ? "Cancelado"
      : statusRoll === 4
        ? "Pendente"
        : statusRoll === 7
          ? "Reembolsado"
          : "Pago"
  const day = pad(((seed * 7) % 28) + 1, 2)
  const month = pad(((seed * 3) % 12) + 1, 2)

  return {
    id: `#${pad(10248 + seed, 5)}`,
    customer: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@email.com`,
    plan,
    months,
    amount: Number((months * pricePerMonth).toFixed(2)),
    method: methods[seed % methods.length],
    status,
    date: `${day}/${month}/2026`,
  }
})

export const orderStats = {
  total: orders.length,
  paid: orders.filter((o) => o.status === "Pago").length,
  pending: orders.filter((o) => o.status === "Pendente").length,
  revenue: orders
    .filter((o) => o.status === "Pago")
    .reduce((sum, o) => sum + o.amount, 0),
}
