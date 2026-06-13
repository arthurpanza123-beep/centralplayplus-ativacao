"use client"

import type React from "react"
import { useRef, useState } from "react"
import Image from "next/image"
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

const CODE_LENGTH = 4

const features = [
  {
    icon: Zap,
    title: "Ativação instantânea",
    desc: "Liberação imediata após inserir o código.",
  },
  {
    icon: Tv,
    title: "Multi-plataforma",
    desc: "Smart TV, TV Box, Fire Stick e celular.",
  },
  {
    icon: ShieldCheck,
    title: "Conexão segura",
    desc: "Seus dados Xtream protegidos de ponta a ponta.",
  },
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
      setMessage("Preencha os 4 caracteres do código de ativação.")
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
    <main className="brand-glow relative min-h-[calc(100svh-4rem)] overflow-hidden px-5 py-10 lg:py-16">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Vitrine da marca */}
        <section className="hidden flex-col lg:flex">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-accent-foreground">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Central Play Plus Premium
          </span>

          <div className="relative mt-8 flex items-center gap-5">
            <div className="absolute -inset-6 -z-10 rounded-full bg-primary/20 blur-3xl" />
            <Image
              src="/central-play-plus-logo.png"
              alt="Central Play Plus"
              width={96}
              height={96}
              className="size-24 shrink-0 drop-shadow-[0_8px_30px_rgba(47,123,255,0.45)]"
              priority
            />
            <div>
              <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground">
                Ative seu acesso premium
              </h1>
              <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
                Insira o código exibido no app da sua TV e comece a assistir em segundos.
              </p>
            </div>
          </div>

          <ul className="mt-10 flex flex-col gap-3">
            {features.map(({ icon: Icon, title, desc }) => (
              <li
                key={title}
                className="flex items-start gap-3.5 rounded-2xl border border-border/60 bg-card/50 p-4 backdrop-blur-sm"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-primary/20">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">{title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Card de ativação */}
        <section className="relative w-full">
          {/* Borda em gradiente */}
          <div className="rounded-[26px] bg-gradient-to-b from-primary/40 via-border/40 to-transparent p-px shadow-[0_40px_90px_-24px_rgba(0,0,0,0.8)]">
            <div className="overflow-hidden rounded-[25px] bg-card/85 backdrop-blur-xl">
              {/* Topo */}
              <div className="relative border-b border-border/60 px-7 pb-7 pt-8 text-center">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
                <Image
                  src="/central-play-plus-logo.png"
                  alt="Central Play Plus"
                  width={56}
                  height={56}
                  className="mx-auto size-14 drop-shadow-[0_6px_20px_rgba(47,123,255,0.4)] lg:hidden"
                  priority
                />
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground lg:mt-0">
                  {status === "success" ? "Tudo pronto!" : "Ativar dispositivo"}
                </h2>
                <p className="mx-auto mt-2 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
                  {status === "success"
                    ? "Seu acesso foi liberado com sucesso."
                    : "Digite o código de 4 dígitos do seu aparelho."}
                </p>
              </div>

              <div className="px-7 py-7">
                {status === "success" ? (
                  <div className="flex flex-col items-center text-center">
                    <span className="flex size-16 items-center justify-center rounded-2xl bg-success/15 text-success ring-1 ring-success/30">
                      <CheckCircle2 className="size-9" aria-hidden="true" />
                    </span>
                    <div className="mt-6 w-full rounded-2xl border border-border/70 bg-secondary/40 px-4 py-3.5 text-left">
                      <p className="text-xs text-muted-foreground">Código ativado</p>
                      <p className="mt-0.5 font-mono text-2xl font-semibold tracking-[0.4em] text-foreground">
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
                      <div className="flex justify-center gap-3">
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
                            className="size-16 rounded-2xl border border-input bg-secondary/40 text-center font-mono text-3xl font-semibold uppercase text-foreground shadow-inner outline-none transition-all focus:border-ring focus:bg-secondary/70 focus:ring-2 focus:ring-ring/40"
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
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Já tem dispositivos ativos?{" "}
            <Link
              href="/dispositivos"
              className="font-medium text-accent-foreground transition-colors hover:text-primary"
            >
              Gerenciar dispositivos
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
