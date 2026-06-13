"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MonitorSmartphone, Radio } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Ativar", icon: Radio },
  { href: "/dispositivos", label: "Dispositivos", icon: MonitorSmartphone },
]

export function TopNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative size-9 shrink-0">
            <Image
              src="/central-play-plus-logo.png"
              alt="Central Play Plus"
              fill
              priority
              className="object-contain drop-shadow-[0_4px_14px_rgba(47,123,255,0.45)]"
            />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
            Central Play <span className="text-primary">Plus</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-border/70 bg-secondary/40 p-1">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors sm:px-4",
                  active
                    ? "bg-primary text-primary-foreground shadow-[0_4px_18px_rgba(47,123,255,0.35)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
