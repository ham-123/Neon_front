"use client"

import React from "react"
import { Suspense } from "react"
import { useSearchParams } from "next/navigation"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calendar,
  Download,
  Filter,
  Search,
  TrendingDown,
  TrendingUp,
  Wallet,
  Receipt,
  CreditCard,
  PiggyBank,
  Plus,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const cashFlowData = [
  { month: "Jan", revenus: 45000, depenses: 32000 },
  { month: "Fev", revenus: 52000, depenses: 35000 },
  { month: "Mar", revenus: 48000, depenses: 38000 },
  { month: "Avr", revenus: 61000, depenses: 42000 },
  { month: "Mai", revenus: 55000, depenses: 39000 },
  { month: "Jun", revenus: 67000, depenses: 45000 },
]

const transactions = [
  {
    id: "TRX-001",
    date: "2024-01-15",
    description: "Vente - Commande #CMD-2024-0156",
    category: "Ventes",
    type: "credit",
    amount: 2450.0,
    status: "complete",
  },
  {
    id: "TRX-002",
    date: "2024-01-15",
    description: "Achat stock - TechPro Distribution",
    category: "Achats",
    type: "debit",
    amount: 8500.0,
    status: "complete",
  },
  {
    id: "TRX-003",
    date: "2024-01-14",
    description: "Salaires - Janvier 2024",
    category: "Salaires",
    type: "debit",
    amount: 15600.0,
    status: "complete",
  },
  {
    id: "TRX-004",
    date: "2024-01-14",
    description: "Vente - Commande #CMD-2024-0155",
    category: "Ventes",
    type: "credit",
    amount: 1890.0,
    status: "en attente",
  },
  {
    id: "TRX-005",
    date: "2024-01-13",
    description: "Loyer bureaux - Janvier",
    category: "Charges",
    type: "debit",
    amount: 3200.0,
    status: "complete",
  },
  {
    id: "TRX-006",
    date: "2024-01-13",
    description: "Vente - Commande #CMD-2024-0154",
    category: "Ventes",
    type: "credit",
    amount: 5670.0,
    status: "complete",
  },
]

const invoices = [
  {
    id: "FAC-2024-0089",
    client: "Tech Solutions SARL",
    date: "2024-01-15",
    dueDate: "2024-02-15",
    amount: 4500.0,
    status: "envoyee",
  },
  {
    id: "FAC-2024-0088",
    client: "Digital Agency",
    date: "2024-01-14",
    dueDate: "2024-02-14",
    amount: 2890.0,
    status: "payee",
  },
  {
    id: "FAC-2024-0087",
    client: "StartUp Innovation",
    date: "2024-01-12",
    dueDate: "2024-02-12",
    amount: 7650.0,
    status: "en retard",
  },
  {
    id: "FAC-2024-0086",
    client: "Commerce Plus",
    date: "2024-01-10",
    dueDate: "2024-02-10",
    amount: 1230.0,
    status: "payee",
  },
]

const expensesByCategory = [
  { category: "Salaires", amount: 45000, percentage: 45 },
  { category: "Achats", amount: 25000, percentage: 25 },
  { category: "Charges", amount: 15000, percentage: 15 },
  { category: "Marketing", amount: 8000, percentage: 8 },
  { category: "Autres", amount: 7000, percentage: 7 },
]

const stats = [
  {
    title: "Solde actuel",
    value: "156 780 €",
    change: "+12.5%",
    trend: "up",
    icon: Wallet,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Revenus du mois",
    value: "67 450 €",
    change: "+8.3%",
    trend: "up",
    icon: TrendingUp,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Depenses du mois",
    value: "45 230 €",
    change: "-3.2%",
    trend: "down",
    icon: TrendingDown,
    color: "text-rose-400",
    bgColor: "bg-rose-500/10",
  },
  {
    title: "Factures en attente",
    value: "12 150 €",
    change: "5 factures",
    trend: "neutral",
    icon: Receipt,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
]

function Loading() {
  return null
}

export default function AccountingPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const searchParams = useSearchParams()

  return (
    <Suspense fallback={<Loading />}>
      <AppShell>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Comptabilite</h1>
              <p className="text-muted-foreground">
                Suivez vos finances et gerez votre tresorerie
              </p>
            </div>
            <div className="flex gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Cette semaine</SelectItem>
                  <SelectItem value="month">Ce mois</SelectItem>
                  <SelectItem value="quarter">Ce trimestre</SelectItem>
                  <SelectItem value="year">Cette annee</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                Exporter
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.title} className="border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <span
                      className={`text-xs ${
                        stat.trend === "up"
                          ? "text-emerald-400"
                          : stat.trend === "down"
                            ? "text-rose-400"
                            : "text-muted-foreground"
                      }`}
                    >
                      {stat.change}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="border-border/50 bg-card/50 backdrop-blur lg:col-span-2">
              <CardHeader>
                <CardTitle>Flux de tresorerie</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={cashFlowData}>
                      <defs>
                        <linearGradient id="colorRevenus" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorDepenses" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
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
                      <Area
                        type="monotone"
                        dataKey="revenus"
                        stroke="#10b981"
                        fillOpacity={1}
                        fill="url(#colorRevenus)"
                        name="Revenus"
                      />
                      <Area
                        type="monotone"
                        dataKey="depenses"
                        stroke="#f43f5e"
                        fillOpacity={1}
                        fill="url(#colorDepenses)"
                        name="Depenses"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle>Depenses par categorie</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {expensesByCategory.map((item) => (
                    <div key={item.category} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground">{item.category}</span>
                        <span className="text-muted-foreground">
                          {item.amount.toLocaleString("fr-FR")} €
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for Transactions and Invoices */}
          <Tabs defaultValue="transactions" className="space-y-4">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="invoices">Factures</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions">
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle>Historique des transactions</CardTitle>
                    <div className="flex gap-2">
                      <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Rechercher..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9"
                        />
                      </div>
                      <Button variant="outline" size="icon">
                        <Filter className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-border/50 hover:bg-transparent">
                          <TableHead>Transaction</TableHead>
                          <TableHead>Categorie</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Montant</TableHead>
                          <TableHead>Statut</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {transactions.map((tx) => (
                          <TableRow
                            key={tx.id}
                            className="border-border/50 hover:bg-muted/50"
                          >
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div
                                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                                    tx.type === "credit"
                                      ? "bg-emerald-500/10"
                                      : "bg-rose-500/10"
                                  }`}
                                >
                                  {tx.type === "credit" ? (
                                    <ArrowDownLeft className="h-5 w-5 text-emerald-400" />
                                  ) : (
                                    <ArrowUpRight className="h-5 w-5 text-rose-400" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-foreground">
                                    {tx.description}
                                  </p>
                                  <p className="text-xs text-muted-foreground">{tx.id}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">{tx.category}</Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(tx.date).toLocaleDateString("fr-FR")}
                            </TableCell>
                            <TableCell
                              className={`text-right font-medium ${
                                tx.type === "credit"
                                  ? "text-emerald-400"
                                  : "text-rose-400"
                              }`}
                            >
                              {tx.type === "credit" ? "+" : "-"}
                              {tx.amount.toLocaleString("fr-FR")} €
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={tx.status === "complete" ? "default" : "secondary"}
                                className={
                                  tx.status === "complete"
                                    ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                                    : "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                                }
                              >
                                {tx.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="invoices">
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle>Factures</CardTitle>
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Nouvelle facture
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-border/50 hover:bg-transparent">
                          <TableHead>Facture</TableHead>
                          <TableHead>Client</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Echeance</TableHead>
                          <TableHead className="text-right">Montant</TableHead>
                          <TableHead>Statut</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {invoices.map((invoice) => (
                          <TableRow
                            key={invoice.id}
                            className="border-border/50 hover:bg-muted/50"
                          >
                            <TableCell className="font-medium text-foreground">
                              {invoice.id}
                            </TableCell>
                            <TableCell className="text-foreground">
                              {invoice.client}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(invoice.date).toLocaleDateString("fr-FR")}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(invoice.dueDate).toLocaleDateString("fr-FR")}
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {invoice.amount.toLocaleString("fr-FR")} €
                            </TableCell>
                            <TableCell>
                              <Badge
                                className={
                                  invoice.status === "payee"
                                    ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                                    : invoice.status === "en retard"
                                      ? "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                                      : "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                                }
                              >
                                {invoice.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AppShell>
    </Suspense>
  )
}
