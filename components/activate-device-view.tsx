"use client"

import type React from "react"
import { useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
  Tv,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const CODE_LENGTH = 6

const benefits = [
  { icon: Zap, label: "Ativação instantânea" },
  { icon: Tv, label: "Smart TV, TV Box e celular" },
  { icon: ShieldCheck, label: "Conexão segura" },
]

type Status = "idle" | "loading" | "success" | "error"

export function ActivateDeviceView() {
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""))
  const [nickname, setNickname] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const code = digits.join("")

  function sanitize(value: string) {
    return value.toUpperCase().replace(/[^A-Z0-9]/g, "")
  }

  function handleChange(index: number, value: string) {
    if (status === "error") setStatus("idle")
    const clean = sanitize(value)
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev]
        next[index] = ""
        return next
      })
      return
    }
    setDigits((prev) => {
      const next = [...prev]
      // Permite colar várias letras de uma vez
      const chars = clean.split("")
      let cursor = index
      for (const ch of chars) {
        if (cursor >= CODE_LENGTH) break
        next[cursor] = ch
        cursor++
      }
      const focusIndex = Math.min(cursor, CODE_LENGTH - 1)
      requestAnimationFrame(() => inputsRef.current[focusIndex]?.focus())
      return next
    })
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
    if (e.key === "ArrowLeft" && index > 0) inputsRef.current[index - 1]?.focus()
    if (e.key === "ArrowRight" && index < CODE_LENGTH - 1)
      inputsRef.current[index + 1]?.focus()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (code.length < CODE_LENGTH) {
      setStatus("error")
      setMessage("Preencha os 6 caracteres do código de ativação.")
      return
    }

    setStatus("loading")
    setMessage("")

    try {
      // TODO: integrar com sua API de ativação.
      // const res = await fetch("/api/activate", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ code, nickname }),
      // })
      // if (!res.ok) throw new Error("Falha na ativação")
      await new Promise((r) => setTimeout(r, 1200))

      setStatus("success")
    } catch {
      setStatus("error")
      setMessage("Não foi possível ativar. Verifique o código e tente novamente.")
    }
  }

  function reset() {
    setDigits(Array(CODE_LENGTH).fill(""))
    setNickname("")
    setStatus("idle")
    setMessage("")
    requestAnimationFrame(() => inputsRef.current[0]?.focus())
  }

  return (
    <main className="brand-glow relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-5 py-12">
      <div className="relative w-full max-w-md">
        {/* Card premium */}
        <div className="overflow-hidden rounded-3xl border border-border/80 bg-card/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          {/* Topo com brilho */}
          <div className="relative border-b border-border/60 px-8 pb-7 pt-9 text-center">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-accent-foreground">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Premium
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
              {status === "success" ? "Tudo pronto!" : "Ativar dispositivo"}
            </h1>
            <p className="mx-auto mt-2 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              {status === "success"
                ? "Seu acesso foi liberado com sucesso."
                : "Digite o código exibido no aplicativo da sua TV."}
            </p>
          </div>

          <div className="px-8 py-8">
            {status === "success" ? (
              <div className="flex flex-col items-center text-center">
                <span className="flex size-16 items-center justify-center rounded-2xl bg-success/15 text-success ring-1 ring-success/30">
                  <CheckCircle2 className="size-9" aria-hidden="true" />
                </span>
                <div className="mt-6 w-full rounded-2xl border border-border/70 bg-secondary/40 px-4 py-3.5 text-left">
                  <p className="text-xs text-muted-foreground">Código ativado</p>
                  <p className="mt-0.5 font-mono text-xl font-semibold tracking-[0.25em] text-foreground">
                    {code}
                  </p>
                  {nickname && (
                    <p className="mt-1 text-sm text-secondary-foreground">{nickname}</p>
                  )}
                </div>
                <Button
                  type="button"
                  onClick={reset}
                  className="mt-6 h-12 w-full text-sm font-semibold"
                >
                  Ativar outro dispositivo
                </Button>
                <Link
                  href="/dispositivos"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-foreground transition-colors hover:text-primary"
                >
                  Ver meus dispositivos
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-medium text-foreground">
                    Código de ativação
                  </label>
                  <div className="flex justify-between gap-2">
                    {digits.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          inputsRef.current[i] = el
                        }}
                        value={digit}
                        onChange={(e) => handleChange(i, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(i, e)}
                        inputMode="text"
                        autoComplete="off"
                        autoFocus={i === 0}
                        maxLength={CODE_LENGTH}
                        aria-label={`Caractere ${i + 1} do código`}
                        className="h-14 w-full rounded-xl border border-input bg-secondary/40 text-center font-mono text-2xl font-semibold uppercase text-foreground outline-none transition-all focus:border-ring focus:bg-secondary/70 focus:ring-2 focus:ring-ring/30"
                      />
                    ))}
                  </div>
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
                    className="h-11 w-full rounded-xl border border-input bg-secondary/40 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
                  />
                </div>

                {status === "error" && message && (
                  <p
                    role="alert"
                    className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive-foreground"
                  >
                    {message}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="h-12 w-full text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(47,123,255,0.6)]"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Ativando...
                    </>
                  ) : (
                    <>
                      Ativar agora
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Benefícios */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {benefits.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <Icon className="size-3.5 text-accent-foreground" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
