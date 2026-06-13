"use client"

import { useState } from "react"
import { Sidebar, type DashboardView } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { OverviewView } from "@/components/dashboard/overview-view"
import { OrdersView } from "@/components/dashboard/orders-view"
import { DevicesTable } from "@/components/dashboard/devices-table"

const titles: Record<DashboardView, string> = {
  dashboard: "Visão geral",
  orders: "Pedidos dos clientes",
  activations: "Contagem de ativações",
}

export function DashboardShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [view, setView] = useState<DashboardView>("dashboard")

  return (
    <div className="flex min-h-svh bg-background">
      <Sidebar
        open={sidebarOpen}
        activeView={view}
        onNavigate={(v) => {
          setView(v)
          setSidebarOpen(false)
        }}
      />

      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          aria-label="Fechar menu lateral"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={titles[view]}
          onToggleSidebar={() => setSidebarOpen((s) => !s)}
        />
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6">
          {view === "dashboard" && <OverviewView />}
          {view === "orders" && <OrdersView />}
          {view === "activations" && <DevicesTable />}
        </main>
      </div>
    </div>
  )
}
