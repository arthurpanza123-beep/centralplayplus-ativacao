export type DeviceStatus = "active" | "expiring" | "expired" | "disabled"

export type Device = {
  id: string
  code: string
  nickname: string
  os: string
  app: string
  status: DeviceStatus
  playlist: string
  activatedAt: string
  expiresAt: string
  lastSeen: string
}

export const devices: Device[] = [
  {
    id: "1",
    code: "4KKKKD",
    nickname: "TV da Sala",
    os: "Tizen",
    app: "Xcloudtv",
    status: "active",
    playlist: "Lista Premium HD",
    activatedAt: "12/01/2026",
    expiresAt: "12/01/2027",
    lastSeen: "Agora mesmo",
  },
  {
    id: "2",
    code: "ZFJS1D",
    nickname: "Quarto Casal",
    os: "Android TV",
    app: "Xcloudtv",
    status: "active",
    playlist: "Lista Premium HD",
    activatedAt: "03/02/2026",
    expiresAt: "03/02/2027",
    lastSeen: "Há 5 min",
  },
  {
    id: "3",
    code: "41965K",
    nickname: "TV Box Cozinha",
    os: "Android TV",
    app: "Xcloudtv",
    status: "expiring",
    playlist: "Lista Esportes 4K",
    activatedAt: "20/06/2025",
    expiresAt: "20/06/2026",
    lastSeen: "Há 2 h",
  },
  {
    id: "4",
    code: "758336",
    nickname: "Celular João",
    os: "Tizen",
    app: "Xcloudpro",
    status: "active",
    playlist: "Lista Filmes & Séries",
    activatedAt: "15/03/2026",
    expiresAt: "15/03/2027",
    lastSeen: "Há 1 dia",
  },
  {
    id: "5",
    code: "5FJ2J2",
    nickname: "TV Quarto Filho",
    os: "Fire TV",
    app: "Xcloudtv",
    status: "expired",
    playlist: "Lista Premium HD",
    activatedAt: "01/05/2025",
    expiresAt: "01/05/2026",
    lastSeen: "Há 12 dias",
  },
  {
    id: "6",
    code: "6AA658",
    nickname: "Smart TV Edícula",
    os: "WebOS",
    app: "Xcloudpro",
    status: "active",
    playlist: "Lista Esportes 4K",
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

export const availablePlaylists = [
  "Lista Premium HD",
  "Lista Esportes 4K",
  "Lista Filmes & Séries",
  "Lista Infantil",
  "Lista Internacional",
]
