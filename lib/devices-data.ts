export type DeviceStatus = "active" | "expiring" | "expired" | "disabled"

export type XtreamConnection = {
  server: string
  username: string
}

export type Device = {
  id: string
  code: string
  nickname: string
  os: string
  app: string
  status: DeviceStatus
  xtream: XtreamConnection
  activatedAt: string
  expiresAt: string
  lastSeen: string
}

export const devices: Device[] = [
  {
    id: "1",
    code: "4KKK",
    nickname: "TV da Sala",
    os: "Tizen",
    app: "Xcloudtv",
    status: "active",
    xtream: { server: "http://cinera.tv:8080", username: "joao_sala" },
    activatedAt: "12/01/2026",
    expiresAt: "12/01/2027",
    lastSeen: "Agora mesmo",
  },
  {
    id: "2",
    code: "ZFJS",
    nickname: "Quarto Casal",
    os: "Android TV",
    app: "Xcloudtv",
    status: "active",
    xtream: { server: "http://records.club:25461", username: "casal2026" },
    activatedAt: "03/02/2026",
    expiresAt: "03/02/2027",
    lastSeen: "Há 5 min",
  },
  {
    id: "3",
    code: "4196",
    nickname: "TV Box Cozinha",
    os: "Android TV",
    app: "Xcloudtv",
    status: "expiring",
    xtream: { server: "http://topkoh.xyz:8000", username: "cozinha_box" },
    activatedAt: "20/06/2025",
    expiresAt: "20/06/2026",
    lastSeen: "Há 2 h",
  },
  {
    id: "4",
    code: "7583",
    nickname: "Celular João",
    os: "Tizen",
    app: "Xcloudpro",
    status: "active",
    xtream: { server: "http://dns.355.tv:80", username: "joao_cel" },
    activatedAt: "15/03/2026",
    expiresAt: "15/03/2027",
    lastSeen: "Há 1 dia",
  },
  {
    id: "5",
    code: "5FJ2",
    nickname: "TV Quarto Filho",
    os: "Fire TV",
    app: "Xcloudtv",
    status: "expired",
    xtream: { server: "http://x3box.tv:8080", username: "filho_quarto" },
    activatedAt: "01/05/2025",
    expiresAt: "01/05/2026",
    lastSeen: "Há 12 dias",
  },
  {
    id: "6",
    code: "6AA6",
    nickname: "Smart TV Edícula",
    os: "WebOS",
    app: "Xcloudpro",
    status: "active",
    xtream: { server: "http://topkox.cc:2095", username: "edicula01" },
    activatedAt: "28/04/2026",
    expiresAt: "28/04/2027",
    lastSeen: "Há 3 h",
  },
]

export const statusLabels: Record<DeviceStatus, string> = {
  active: "Ativo",
  expiring: "Expira em breve",
  expired: "Expirado",
  disabled: "Desativado",
}

/** Apenas o host (sem protocolo/porta) para exibição compacta. */
export function serverHost(server: string) {
  return server.replace(/^https?:\/\//, "").replace(/:\d+$/, "")
}
