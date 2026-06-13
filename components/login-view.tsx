"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Lock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = [
  "Política de privacidade",
  "Reembolso",
  "Termos de uso",
  "Como ativar",
]

export function LoginView() {
  const router = useRouter()
  const [email, setEmail] = useState("centralplaytvsuporte@gmail.com")
  const [password, setPassword] = useState("senha1234")
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push("/dashboard/devices"), 600)
  }

  return (
    <main className="flex min-h-svh flex-col bg-background lg:flex-row">
      {/* Painel da marca */}
      <section className="relative flex flex-1 flex-col items-center justify-center gap-8 overflow-hidden border-b border-border px-6 py-16 lg:border-b-0 lg:border-r">
        <div className="relative h-56 w-56 sm:h-72 sm:w-72">
          <Image
            src="/central-play-plus-logo.png"
            alt="Logo da Central Play Plus"
            fill
            priority
            className="object-contain"
          />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Central Play Plus
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Ative e gerencie seus dispositivos em um só lugar
          </p>
        </div>

        <footer className="absolute bottom-6 left-0 right-0 px-6 text-center text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {footerLinks.map((link, i) => (
              <span key={link} className="flex items-center gap-2">
                <a href="#" className="transition-colors hover:text-foreground">
                  {link}
                </a>
                {i < footerLinks.length - 1 && (
                  <span className="text-border">|</span>
                )}
              </span>
            ))}
          </div>
          <p className="mt-2">
            Central Play Plus &copy; 2026 | Todos os direitos reservados
          </p>
          <p className="mt-1 text-muted-foreground/70">Versão do app: 2.15.7</p>
        </footer>
      </section>

      {/* Painel do formulário */}
      <section className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-foreground">
            Entrar
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                E-mail
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-secondary/40 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
                  placeholder="voce@exemplo.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                Senha
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-secondary/40 pl-10 pr-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={show ? "Ocultar senha" : "Mostrar senha"}
                >
                  {show ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="text-right">
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Esqueceu sua senha?
              </a>
            </div>

            <Button type="submit" disabled={loading} className="h-11 w-full text-sm font-semibold">
              {loading ? "Entrando..." : "Entrar"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Não tem uma conta?{" "}
              <a href="#" className="font-semibold text-primary hover:underline">
                Cadastre-se
              </a>
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}
