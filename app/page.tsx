"use client"

import { AppShell } from "@/components/layout/app-shell"
import { KPICard } from "@/components/dashboard/kpi-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { SalesBreakdown } from "@/components/dashboard/sales-breakdown"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { TopProducts } from "@/components/dashboard/top-products"
import { Users, Package, FileText, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
            Tableau de bord
          </h1>
          <p className="text-muted-foreground">
            Bienvenue sur Neogest. Voici un aperçu de votre activité.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard
            title="Clients actifs"
            value="1,284"
            change={12.5}
            icon={Users}
            iconColor="text-primary"
          />
          <KPICard
            title="Produits en stock"
            value="3,456"
            change={-2.3}
            icon={Package}
            iconColor="text-chart-2"
          />
          <KPICard
            title="Factures du mois"
            value="156"
            change={8.1}
            icon={FileText}
            iconColor="text-chart-3"
          />
          <KPICard
            title="Chiffre d'affaires"
            value="98,540 €"
            change={15.3}
            icon={TrendingUp}
            iconColor="text-chart-4"
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <RevenueChart className="lg:col-span-2" />
          <SalesBreakdown />
        </div>

        {/* Bottom Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <RecentActivity className="lg:col-span-1" />
          <QuickActions className="lg:col-span-1" />
          <TopProducts className="lg:col-span-1" />
        </div>
      </div>
    </AppShell>
  )
}
