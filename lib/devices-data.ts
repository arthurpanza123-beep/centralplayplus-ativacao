export type DeviceStatus = "Active" | "Expired" | "Trial"
export type PlaylistStatus = "Success" | "Failed" | "Pending"

export type Device = {
  id: number
  deviceKey: string
  deviceOs: string
  status: DeviceStatus
  playlist: string
  playlistStatus: PlaylistStatus
  ownPlaylist: boolean
  remark: string | null
  appName: string
  country: string | null
  ipAddress: string
  activatedBy: string
}

const osList = ["Tizen", "Androidtv", "Webos", "Fire", "Roku"]
const apps = ["Xcloudtv", "Xcloudpro", "Xcloudtv", "Xcloudtv"]
const playlists = [
  "http://cinera.tv/get.php",
  "http://records.io/list",
  "http://topkoh.net/get",
  "http://dns.355.cc/api",
  "http://x3box.tv/playlist",
  "http://topkox.com/get",
]

function key(seed: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789"
  let out = ""
  let n = seed * 2654435761
  for (let i = 0; i < 6; i++) {
    n = (n ^ (n << 13)) >>> 0
    out += chars[n % chars.length]
  }
  return out
}

function ip(seed: number) {
  if (seed % 3 === 0) {
    return `2804:${(seed * 7) % 9999}:${(seed * 13) % 999}::${seed % 99}`
  }
  return `${45 + (seed % 200)}.${seed % 255}.${(seed * 3) % 255}.${(seed * 7) % 255}`
}

export const devices: Device[] = Array.from({ length: 108 }, (_, i) => {
  const seed = i + 1
  const statusRoll = seed % 11
  const status: DeviceStatus =
    statusRoll === 0 ? "Expired" : statusRoll === 5 ? "Trial" : "Active"
  const playlistRoll = seed % 9
  const playlistStatus: PlaylistStatus =
    playlistRoll === 0 ? "Failed" : playlistRoll === 4 ? "Pending" : "Success"

  return {
    id: seed,
    deviceKey: key(seed),
    deviceOs: osList[seed % osList.length],
    status,
    playlist: playlists[seed % playlists.length],
    playlistStatus,
    ownPlaylist: seed % 7 !== 0,
    remark: null,
    appName: apps[seed % apps.length],
    country: null,
    ipAddress: ip(seed),
    activatedBy: seed % 6 === 0 ? "Reseller" : "Provider",
  }
})

export const deviceStats = {
  total: devices.length,
  active: devices.filter((d) => d.status === "Active").length,
  expired: devices.filter((d) => d.status === "Expired").length,
  trial: devices.filter((d) => d.status === "Trial").length,
}
