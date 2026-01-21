"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Download,
  FileText,
  ShoppingCart,
  CreditCard,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
} from "lucide-react"
import Link from "next/link"

type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
type PaymentStatus = "paid" | "partial" | "pending" | "overdue"

interface Order {
  id: string
  reference: string
  client: string
  date: string
  total: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  items: number
}

const orders: Order[] = [
  {
    id: "1",
    reference: "CMD-2024-1247",
    client: "ABC Corporation",
    date: "2024-01-20",
    total: 12500,
    status: "pending",
    paymentStatus: "pending",
    items: 5,
  },
  {
    id: "2",
    reference: "CMD-2024-1246",
    client: "Tech Solutions SARL",
    date: "2024-01-19",
    total: 8750,
    status: "confirmed",
    paymentStatus: "partial",
    items: 3,
  },
  {
    id: "3",
    reference: "CMD-2024-1245",
    client: "Digital Agency",
    date: "2024-01-18",
    total: 5200,
    status: "shipped",
    paymentStatus: "paid",
    items: 8,
  },
  {
    id: "4",
    reference: "CMD-2024-1244",
    client: "Entreprise XYZ",
    date: "2024-01-17",
    total: 15800,
    status: "delivered",
    paymentStatus: "paid",
    items: 12,
  },
  {
    id: "5",
    reference: "CMD-2024-1243",
    client: "Startup Innovation",
    date: "2024-01-16",
    total: 3200,
    status: "cancelled",
    paymentStatus: "pending",
    items: 2,
  },
  {
    id: "6",
    reference: "CMD-2024-1242",
    client: "Global Services",
    date: "2024-01-15",
    total: 9400,
    status: "delivered",
    paymentStatus: "overdue",
    items: 6,
  },
  {
    id: "7",
    reference: "CMD-2024-1241",
    client: "Local Business",
    date: "2024-01-14",
    total: 2100,
    status: "delivered",
    paymentStatus: "paid",
    items: 4,
  },
  {
    id: "8",
    reference: "CMD-2024-1240",
    client: "Tech Corp",
    date: "2024-01-13",
    total: 18500,
    status: "shipped",
    paymentStatus: "partial",
    items: 15,
  },
]

const statusConfig: Record<OrderStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof Clock }> = {
  pending: { label: "En attente", variant: "secondary", icon: Clock },
  confirmed: { label: "Confirmée", variant: "default", icon: CheckCircle },
  shipped: { label: "Expédiée", variant: "default", icon: ShoppingCart },
  delivered: { label: "Livrée", variant: "outline", icon: CheckCircle },
  cancelled: { label: "Annulée", variant: "destructive", icon: XCircle },
}

const paymentStatusConfig: Record<PaymentStatus, { label: string; className: string }> = {
  paid: { label: "Payé", className: "bg-success/10 text-success" },
  partial: { label: "Partiel", className: "bg-warning/10 text-warning" },
  pending: { label: "En attente", className: "bg-muted text-muted-foreground" },
  overdue: { label: "En retard", className: "bg-destructive/10 text-destructive" },
}

const columns = [
  {
    key: "reference" as const,
    header: "Référence",
    cell: (order: Order) => (
      <span className="font-medium">{order.reference}</span>
    ),
  },
  {
    key: "client" as const,
    header: "Client",
  },
  {
    key: "date" as const,
    header: "Date",
    cell: (order: Order) => (
      <span className="text-muted-foreground">
        {new Date(order.date).toLocaleDateString("fr-FR")}
      </span>
    ),
  },
  {
    key: "items" as const,
    header: "Articles",
    cell: (order: Order) => (
      <span>{order.items} articles</span>
    ),
  },
  {
    key: "total" as const,
    header: "Total",
    cell: (order: Order) => (
      <span className="font-medium">
        {new Intl.NumberFormat("fr-FR", {
          style: "currency",
          currency: "EUR",
        }).format(order.total)}
      </span>
    ),
  },
  {
    key: "status" as const,
    header: "Statut",
    cell: (order: Order) => {
      const config = statusConfig[order.status]
      const Icon = config.icon
      return (
        <Badge variant={config.variant} className="gap-1">
          <Icon className="h-3 w-3" />
          {config.label}
        </Badge>
      )
    },
  },
  {
    key: "paymentStatus" as const,
    header: "Paiement",
    cell: (order: Order) => {
      const config = paymentStatusConfig[order.paymentStatus]
      return (
        <Badge variant="secondary" className={config.className}>
          {config.label}
        </Badge>
      )
    },
  },
  {
    key: "actions" as const,
    header: "",
    cell: (order: Order) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Actions</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Eye className="mr-2 h-4 w-4" />
            Voir détails
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Pencil className="mr-2 h-4 w-4" />
            Modifier
          </DropdownMenuItem>
          <DropdownMenuItem>
            <FileText className="mr-2 h-4 w-4" />
            Générer facture
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Download className="mr-2 h-4 w-4" />
            Exporter PDF
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive focus:text-destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Annuler
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    className: "w-[50px]",
  },
]

export default function SalesPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredOrders = activeTab === "all" 
    ? orders 
    : orders.filter(order => order.status === activeTab)

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    shipped: orders.filter(o => o.status === "shipped").length,
    delivered: orders.filter(o => o.status === "delivered").length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
              Commandes & Ventes
            </h1>
            <p className="text-muted-foreground">
              Gérez vos commandes et suivez vos ventes
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Link href="/ventes/nouvelle">
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle commande
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total commandes</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning/10 p-2">
                  <Clock className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">En attente</p>
                  <p className="text-2xl font-bold">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-chart-2/10 p-2">
                  <ShoppingCart className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Expédiées</p>
                  <p className="text-2xl font-bold">{stats.shipped}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-success/10 p-2">
                  <CreditCard className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">CA Total</p>
                  <p className="text-2xl font-bold">
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 0,
                    }).format(stats.totalRevenue)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Liste des commandes</CardTitle>
                <CardDescription>
                  Toutes vos commandes clients
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filtres
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="all">Toutes ({orders.length})</TabsTrigger>
                <TabsTrigger value="pending">En attente ({stats.pending})</TabsTrigger>
                <TabsTrigger value="shipped">Expédiées ({stats.shipped})</TabsTrigger>
                <TabsTrigger value="delivered">Livrées ({stats.delivered})</TabsTrigger>
              </TabsList>
              <TabsContent value={activeTab} className="mt-0">
                <DataTable
                  columns={columns}
                  data={filteredOrders}
                  searchKey="client"
                  searchPlaceholder="Rechercher par client..."
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
