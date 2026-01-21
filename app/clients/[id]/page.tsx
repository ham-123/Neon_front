"use client"

import { use } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Pencil,
  Mail,
  Phone,
  MapPin,
  Building,
  Calendar,
  ShoppingCart,
  CreditCard,
  TrendingUp,
  FileText,
  MoreHorizontal,
} from "lucide-react"
import Link from "next/link"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

// Mock data for the client
const client = {
  id: "1",
  name: "Jean Dupont",
  email: "jean.dupont@abc.com",
  phone: "+33 6 12 34 56 78",
  company: "ABC Corporation",
  address: "123 Rue du Commerce, 75001 Paris",
  status: "active",
  totalOrders: 24,
  totalSpent: 45600,
  balance: 2500,
  createdAt: "2023-06-15",
  notes: "Client fidèle, préfère les livraisons le matin.",
}

const orders = [
  { id: "CMD-2024-1247", date: "2024-01-18", total: 3200, status: "pending" },
  { id: "CMD-2024-1238", date: "2024-01-10", total: 1800, status: "delivered" },
  { id: "CMD-2024-1225", date: "2024-01-02", total: 5400, status: "delivered" },
  { id: "CMD-2023-1198", date: "2023-12-15", total: 2100, status: "delivered" },
  { id: "CMD-2023-1180", date: "2023-12-01", total: 4500, status: "delivered" },
]

const transactions = [
  { id: "TRX-001", date: "2024-01-15", type: "payment", amount: 3200, method: "Virement" },
  { id: "TRX-002", date: "2024-01-05", type: "invoice", amount: 5700, reference: "FAC-2024-001" },
  { id: "TRX-003", date: "2023-12-20", type: "payment", amount: 2100, method: "Carte" },
  { id: "TRX-004", date: "2023-12-10", type: "invoice", amount: 4500, reference: "FAC-2023-098" },
]

const revenueData = [
  { month: "Juil", amount: 3200 },
  { month: "Août", amount: 2800 },
  { month: "Sep", amount: 4100 },
  { month: "Oct", amount: 3500 },
  { month: "Nov", amount: 5200 },
  { month: "Déc", amount: 6600 },
  { month: "Jan", amount: 5400 },
]

export default function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  
  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Link href="/clients">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                  {client.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight">{client.name}</h1>
                  <Badge variant="secondary" className="bg-success/10 text-success">
                    Actif
                  </Badge>
                </div>
                <p className="text-muted-foreground">{client.company}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Button>
            <Button variant="outline" size="sm">
              <Phone className="mr-2 h-4 w-4" />
              Appeler
            </Button>
            <Button size="sm">
              <Pencil className="mr-2 h-4 w-4" />
              Modifier
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Commandes</p>
                  <p className="text-2xl font-bold">{client.totalOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-success/10 p-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">CA Généré</p>
                  <p className="text-2xl font-bold">
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 0,
                    }).format(client.totalSpent)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning/10 p-2">
                  <CreditCard className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Solde dû</p>
                  <p className="text-2xl font-bold text-warning">
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                    }).format(client.balance)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-chart-2/10 p-2">
                  <Calendar className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Client depuis</p>
                  <p className="text-2xl font-bold">
                    {new Date(client.createdAt).toLocaleDateString("fr-FR", { 
                      month: "short", 
                      year: "numeric" 
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            <Tabs defaultValue="orders">
              <TabsList>
                <TabsTrigger value="orders">Commandes</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="analytics">Analyse</TabsTrigger>
              </TabsList>

              <TabsContent value="orders" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Historique des commandes</CardTitle>
                    <CardDescription>Les dernières commandes de ce client</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {orders.map(order => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between rounded-lg border border-border p-3"
                        >
                          <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-muted p-2">
                              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <Badge
                              variant="secondary"
                              className={
                                order.status === "delivered"
                                  ? "bg-success/10 text-success"
                                  : "bg-warning/10 text-warning"
                              }
                            >
                              {order.status === "delivered" ? "Livrée" : "En cours"}
                            </Badge>
                            <span className="font-medium">
                              {new Intl.NumberFormat("fr-FR", {
                                style: "currency",
                                currency: "EUR",
                              }).format(order.total)}
                            </span>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="mt-4 w-full bg-transparent">
                      Voir toutes les commandes
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="transactions" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Historique des transactions</CardTitle>
                    <CardDescription>Paiements et factures</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {transactions.map(transaction => (
                        <div
                          key={transaction.id}
                          className="flex items-center justify-between rounded-lg border border-border p-3"
                        >
                          <div className="flex items-center gap-4">
                            <div className={`rounded-lg p-2 ${
                              transaction.type === "payment" 
                                ? "bg-success/10" 
                                : "bg-chart-2/10"
                            }`}>
                              {transaction.type === "payment" ? (
                                <CreditCard className="h-4 w-4 text-success" />
                              ) : (
                                <FileText className="h-4 w-4 text-chart-2" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium">
                                {transaction.type === "payment" 
                                  ? `Paiement - ${transaction.method}` 
                                  : `Facture ${transaction.reference}`
                                }
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(transaction.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>
                          </div>
                          <span className={`font-medium ${
                            transaction.type === "payment" 
                              ? "text-success" 
                              : ""
                          }`}>
                            {transaction.type === "payment" ? "+" : ""}
                            {new Intl.NumberFormat("fr-FR", {
                              style: "currency",
                              currency: "EUR",
                            }).format(transaction.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Évolution du CA</CardTitle>
                    <CardDescription>Chiffre d'affaires généré par ce client</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="oklch(0.65 0.15 165)" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="oklch(0.65 0.15 165)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="oklch(0.25 0.005 285)"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                            tickFormatter={(value) => `${value / 1000}k`}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "oklch(0.18 0.005 285)",
                              border: "1px solid oklch(0.25 0.005 285)",
                              borderRadius: "8px",
                            }}
                            formatter={(value: number) => [
                              new Intl.NumberFormat("fr-FR", {
                                style: "currency",
                                currency: "EUR",
                              }).format(value),
                              "CA"
                            ]}
                          />
                          <Area
                            type="monotone"
                            dataKey="amount"
                            stroke="oklch(0.65 0.15 165)"
                            strokeWidth={2}
                            fill="url(#colorAmount)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-1">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Informations de contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{client.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{client.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{client.company}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{client.address}</span>
                </div>
              </CardContent>
            </Card>

            {/* Balance */}
            {client.balance > 0 && (
              <Card className="border-warning/50 bg-warning/5">
                <CardHeader>
                  <CardTitle className="text-base">Solde à recouvrer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-warning">
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format(client.balance)}
                    </p>
                    <p className="text-sm text-muted-foreground">En attente de paiement</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                      Relancer
                    </Button>
                    <Button className="flex-1" size="sm">
                      Enregistrer paiement
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {client.notes || "Aucune note"}
                </p>
                <Button variant="ghost" className="mt-2 h-auto p-0 text-sm text-primary">
                  Modifier les notes
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Nouvelle commande
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="mr-2 h-4 w-4" />
                  Créer un devis
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Enregistrer paiement
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
