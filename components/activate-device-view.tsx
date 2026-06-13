"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import {
  CheckCircle2,
  Loader2,
  MonitorSmartphone,
  ShieldCheck,
  Tv,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  { icon: Zap, label: "Ativação instantânea" },
  { icon: Tv, label: "Compatível com Smart TV, TV Box e celular" },
  { icon: ShieldCheck, label: "Conexão segura e estável" },
]

type Status = "idle" | "loading" | "success" | "error"

export function ActivateDeviceView() {
  const [code, setCode] = useState("")
  const [nickname, setNickname] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  function formatCode(value: string) {
    // Mantém apenas letras/números, maiúsculo, máximo 8 caracteres
    return value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 8)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (code.length < 6) {
      setStatus("error")
      setMessage("Informe um código de ativação válido (mín. 6 caracteres).")
      return
    }

    setStatus("loading")
    setMessage("")

    try {
      // TODO: integrar com sua API de ativação.
      // Exemplo:
      // const res = await fetch("/api/activate", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ code, nickname }),
      // })
      // if (!res.ok) throw new Error("Falha na ativação")
      await new Promise((r) => setTimeout(r, 1200))

      setStatus("success")
      setMessage("")
    } catch {
      setStatus("error")
      setMessage("Não foi possível ativar. Verifique o código e tente novamente.")
    }
  }

  function reset() {
    setCode("")
    setNickname("")
    setStatus("idle")
    setMessage("")
  }

  return (
    <main className="flex min-h-svh flex-col lg:flex-row">
      {/* Painel da marca */}
      <section className="brand-glow relative flex flex-1 flex-col items-center justify-center gap-8 overflow-hidden border-b border-border px-6 py-14 lg:border-b-0 lg:border-r lg:py-16">
        <div className="relative h-44 w-44 animate-float-soft sm:h-56 sm:w-56 lg:h-64 lg:w-64">
          <Image
            src="/central-play-plus-logo.png"
            alt="Logo da Central Play Plus"
            fill
            priority
            className="object-contain drop-shadow-[0_12px_40px_rgba(47,123,255,0.35)]"
          />
        </div>

        <div className="max-w-sm text-center">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Central Play Plus
          </h1>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
            Ative o seu aplicativo em segundos e comece a assistir agora mesmo.
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {benefits.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-sm text-secondary-foreground"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* Painel do formulário */}
      <section className="flex flex-1 items-center justify-center px-6 py-14 lg:py-16">
        <div className="w-full max-w-sm">
          {status === "success" ? (
            <div className="flex flex-col items-center text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-success/15 text-success">
                <CheckCircle2 className="size-9" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground">
                Dispositivo ativado!
              </h2>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {nickname ? `"${nickname}" foi ativado` : "Seu dispositivo foi ativado"} com
                sucesso. Abra o aplicativo na sua TV para começar a assistir.
              </p>
              <div className="mt-6 w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-left">
                <p className="text-xs text-muted-foreground">Código ativado</p>
                <p className="mt-0.5 font-mono text-lg font-semibold tracking-widest text-foreground">
                  {code}
                </p>
              </div>
              <Button
                type="button"
                onClick={reset}
                className="mt-6 h-11 w-full text-sm font-semibold"
              >
                Ativar outro dispositivo
              </Button>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center text-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <MonitorSmartphone className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Ativar dispositivo
                </h2>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Digite o código exibido no aplicativo da sua TV para liberar o acesso.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="code"
                    className="text-sm font-medium text-foreground"
                  >
                    Código de ativação
                  </label>
                  <input
                    id="code"
                    inputMode="text"
                    autoComplete="off"
                    autoFocus
                    value={code}
                    onChange={(e) => {
                      setCode(formatCode(e.target.value))
                      if (status === "error") setStatus("idle")
                    }}
                    placeholder="EX: 4KKKKD"
                    className="h-14 w-full rounded-xl border border-input bg-secondary/40 px-4 text-center font-mono text-2xl font-semibold uppercase tracking-[0.3em] text-foreground outline-none transition-colors placeholder:tracking-normal placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="nickname"
                    className="text-sm font-medium text-foreground"
                  >
                    Apelido do dispositivo{" "}
                    <span className="font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <input
                    id="nickname"
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Ex: TV da sala"
                    className="h-11 w-full rounded-lg border border-input bg-secondary/40 px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
                  />
                </div>

                {status === "error" && message && (
                  <p
                    role="alert"
                    className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
                  >
                    {message}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="h-12 w-full text-sm font-semibold"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Ativando...
                    </>
                  ) : (
                    "Ativar dispositivo"
                  )}
                </Button>

                <p className="text-center text-xs leading-relaxed text-muted-foreground">
                  O código aparece na tela inicial do aplicativo instalado na sua TV ou
                  TV Box.
                </p>
              </form>
            </>
          )}

          <footer className="mt-10 text-center text-xs text-muted-foreground/70">
            Central Play Plus &copy; 2026 &middot; Todos os direitos reservados
          </footer>
        </div>
      </section>
    </main>
  )
}
