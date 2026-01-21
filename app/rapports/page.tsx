"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  Pie,
  PieChart as RechartsPie,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 45000, expenses: 32000, profit: 13000 },
  { month: "Fev", revenue: 52000, expenses: 35000, profit: 17000 },
  { month: "Mar", revenue: 48000, expenses: 38000, profit: 10000 },
  { month: "Avr", revenue: 61000, expenses: 42000, profit: 19000 },
  { month: "Mai", revenue: 55000, expenses: 39000, profit: 16000 },
  { month: "Jun", revenue: 67000, expenses: 45000, profit: 22000 },
  { month: "Jul", revenue: 72000, expenses: 48000, profit: 24000 },
  { month: "Aou", revenue: 58000, expenses: 41000, profit: 17000 },
  { month: "Sep", revenue: 65000, expenses: 44000, profit: 21000 },
  { month: "Oct", revenue: 78000, expenses: 52000, profit: 26000 },
  { month: "Nov", revenue: 82000, expenses: 55000, profit: 27000 },
  { month: "Dec", revenue: 95000, expenses: 62000, profit: 33000 },
]

const salesByCategory = [
  { name: "Smartphones", value: 45, color: "#3b82f6" },
  { name: "Accessoires", value: 25, color: "#10b981" },
  { name: "Tablettes", value: 15, color: "#8b5cf6" },
  { name: "Reparations", value: 10, color: "#f59e0b" },
  { name: "Autres", value: 5, color: "#6b7280" },
]

const topProducts = [
  { name: "iPhone 15 Pro", sales: 156, revenue: 187200, growth: 12.5 },
  { name: "Samsung S24", sales: 134, revenue: 120600, growth: 8.3 },
  { name: "MacBook Air M3", sales: 45, revenue: 58500, growth: 15.2 },
  { name: "AirPods Pro", sales: 234, revenue: 58500, growth: -3.2 },
  { name: "iPad Pro", sales: 67, revenue: 73700, growth: 22.1 },
]

const clientStats = [
  { month: "Jan", nouveaux: 45, actifs: 320, perdus: 12 },
  { month: "Fev", nouveaux: 52, actifs: 358, perdus: 14 },
  { month: "Mar", nouveaux: 38, actifs: 382, perdus: 14 },
  { month: "Avr", nouveaux: 65, actifs: 433, perdus: 14 },
  { month: "Mai", nouveaux: 48, actifs: 467, perdus: 14 },
  { month: "Jun", nouveaux: 72, actifs: 525, perdus: 14 },
]

const kpis = [
  {
    title: "Chiffre d'affaires",
    value: "778 000 €",
    change: "+18.2%",
    trend: "up",
    icon: DollarSign,
    description: "vs annee precedente",
  },
  {
    title: "Commandes",
    value: "2,456",
    change: "+12.5%",
    trend: "up",
    icon: ShoppingCart,
    description: "vs annee precedente",
  },
  {
    title: "Clients actifs",
    value: "525",
    change: "+64%",
    trend: "up",
    icon: Users,
    description: "vs annee precedente",
  },
  {
    title: "Produits vendus",
    value: "8,234",
    change: "+22.1%",
    trend: "up",
    icon: Package,
    description: "vs annee precedente",
  },
]

const reportTypes = [
  {
    id: "sales",
    title: "Rapport des ventes",
    description: "Analyse detaillee des ventes par periode",
    icon: BarChart3,
    lastGenerated: "2024-01-15",
  },
  {
    id: "inventory",
    title: "Rapport de stock",
    description: "Etat des stocks et mouvements",
    icon: Package,
    lastGenerated: "2024-01-14",
  },
  {
    id: "financial",
    title: "Rapport financier",
    description: "Bilan comptable et tresorerie",
    icon: DollarSign,
    lastGenerated: "2024-01-10",
  },
  {
    id: "clients",
    title: "Rapport clients",
    description: "Analyse de la base clients",
    icon: Users,
    lastGenerated: "2024-01-12",
  },
]

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("year")

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Rapports & Analyses
            </h1>
            <p className="text-muted-foreground">
              Visualisez vos performances et generez des rapports
            </p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Ce mois</SelectItem>
                <SelectItem value="quarter">Ce trimestre</SelectItem>
                <SelectItem value="year">Cette annee</SelectItem>
                <SelectItem value="custom">Personnalise</SelectItem>
              </SelectContent>
            </Select>
            <Button className="gap-2">
              <Download className="h-4 w-4" />
              Exporter PDF
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.title} className="border-border/50 bg-card/50 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <kpi.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      kpi.trend === "up" ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {kpi.trend === "up" ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {kpi.change}
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                  <p className="text-sm text-muted-foreground">{kpi.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {kpi.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Revenue Chart */}
          <Card className="border-border/50 bg-card/50 backdrop-blur lg:col-span-2">
            <CardHeader>
              <CardTitle>Evolution du chiffre d&apos;affaires</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => `${value.toLocaleString("fr-FR")} €`}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      name="CA"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                    <Area
                      type="monotone"
                      dataKey="profit"
                      name="Profit"
                      stroke="#10b981"
                      fillOpacity={1}
                      fill="url(#colorProfit)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sales by Category */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Ventes par categorie</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={salesByCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {salesByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => `${value}%`}
                    />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {salesByCategory.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-foreground">{item.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Second Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Top Products */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Produits les plus vendus</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, idx) => (
                  <div
                    key={product.name}
                    className="flex items-center justify-between rounded-lg border border-border/50 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {product.sales} ventes
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">
                        {product.revenue.toLocaleString("fr-FR")} €
                      </p>
                      <p
                        className={`flex items-center justify-end gap-1 text-sm ${
                          product.growth >= 0 ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {product.growth >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {product.growth >= 0 ? "+" : ""}
                        {product.growth}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Client Evolution */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Evolution de la base clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={clientStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar
                      dataKey="nouveaux"
                      name="Nouveaux"
                      fill="#3b82f6"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="perdus"
                      name="Perdus"
                      fill="#f43f5e"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Report Templates */}
        <Card className="border-border/50 bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle>Generer un rapport</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {reportTypes.map((report) => (
                <div
                  key={report.id}
                  className="group cursor-pointer rounded-lg border border-border/50 p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <report.icon className="h-5 w-5 text-primary" />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-3">
                    <p className="font-medium text-foreground">{report.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {report.description}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Derniere generation:{" "}
                      {new Date(report.lastGenerated).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
