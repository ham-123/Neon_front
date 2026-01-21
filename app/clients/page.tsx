"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  Mail,
  Phone,
  Users,
  TrendingUp,
  CreditCard,
  AlertTriangle,
  Filter,
  Building,
} from "lucide-react"
import Link from "next/link"

type ClientStatus = "active" | "inactive" | "prospect"

interface Client {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: ClientStatus
  totalOrders: number
  totalSpent: number
  balance: number
  lastOrder: string
  createdAt: string
}

const clients: Client[] = [
  {
    id: "1",
    name: "Jean Dupont",
    email: "jean.dupont@abc.com",
    phone: "+33 6 12 34 56 78",
    company: "ABC Corporation",
    status: "active",
    totalOrders: 24,
    totalSpent: 45600,
    balance: 0,
    lastOrder: "2024-01-18",
    createdAt: "2023-06-15",
  },
  {
    id: "2",
    name: "Marie Martin",
    email: "marie.martin@techsol.fr",
    phone: "+33 6 98 76 54 32",
    company: "Tech Solutions SARL",
    status: "active",
    totalOrders: 18,
    totalSpent: 32400,
    balance: 2500,
    lastOrder: "2024-01-15",
    createdAt: "2023-08-20",
  },
  {
    id: "3",
    name: "Pierre Bernard",
    email: "p.bernard@digital.fr",
    phone: "+33 6 11 22 33 44",
    company: "Digital Agency",
    status: "active",
    totalOrders: 12,
    totalSpent: 18500,
    balance: 0,
    lastOrder: "2024-01-10",
    createdAt: "2023-09-05",
  },
  {
    id: "4",
    name: "Sophie Leroy",
    email: "s.leroy@xyz.com",
    phone: "+33 6 55 66 77 88",
    company: "Entreprise XYZ",
    status: "inactive",
    totalOrders: 8,
    totalSpent: 12300,
    balance: 1200,
    lastOrder: "2023-11-20",
    createdAt: "2023-04-10",
  },
  {
    id: "5",
    name: "Lucas Moreau",
    email: "lucas@startup.io",
    phone: "+33 6 99 88 77 66",
    company: "Startup Innovation",
    status: "prospect",
    totalOrders: 0,
    totalSpent: 0,
    balance: 0,
    lastOrder: "-",
    createdAt: "2024-01-05",
  },
  {
    id: "6",
    name: "Emma Petit",
    email: "emma.petit@global.fr",
    phone: "+33 6 44 55 66 77",
    company: "Global Services",
    status: "active",
    totalOrders: 32,
    totalSpent: 67800,
    balance: 4500,
    lastOrder: "2024-01-19",
    createdAt: "2022-12-01",
  },
]

const statusConfig: Record<ClientStatus, { label: string; className: string }> = {
  active: { label: "Actif", className: "bg-success/10 text-success" },
  inactive: { label: "Inactif", className: "bg-muted text-muted-foreground" },
  prospect: { label: "Prospect", className: "bg-chart-2/10 text-chart-2" },
}

const columns = [
  {
    key: "name" as const,
    header: "Client",
    cell: (client: Client) => (
      <div className="flex items-center gap-3">
        <Avatar className="h-9 w-9">
          <AvatarImage src="/placeholder.svg" />
          <AvatarFallback className="bg-primary/10 text-primary text-xs">
            {client.name.split(" ").map(n => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{client.name}</p>
          <p className="text-xs text-muted-foreground">{client.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "company" as const,
    header: "Entreprise",
    cell: (client: Client) => (
      <div className="flex items-center gap-2">
        <Building className="h-4 w-4 text-muted-foreground" />
        <span>{client.company}</span>
      </div>
    ),
  },
  {
    key: "totalOrders" as const,
    header: "Commandes",
    cell: (client: Client) => (
      <span className="font-medium">{client.totalOrders}</span>
    ),
  },
  {
    key: "totalSpent" as const,
    header: "CA Généré",
    cell: (client: Client) => (
      <span className="font-medium">
        {new Intl.NumberFormat("fr-FR", {
          style: "currency",
          currency: "EUR",
          maximumFractionDigits: 0,
        }).format(client.totalSpent)}
      </span>
    ),
  },
  {
    key: "balance" as const,
    header: "Solde dû",
    cell: (client: Client) => (
      <span className={client.balance > 0 ? "font-medium text-warning" : "text-muted-foreground"}>
        {client.balance > 0 
          ? new Intl.NumberFormat("fr-FR", {
              style: "currency",
              currency: "EUR",
            }).format(client.balance)
          : "-"
        }
      </span>
    ),
  },
  {
    key: "status" as const,
    header: "Statut",
    cell: (client: Client) => {
      const config = statusConfig[client.status]
      return (
        <Badge variant="secondary" className={config.className}>
          {config.label}
        </Badge>
      )
    },
  },
  {
    key: "lastOrder" as const,
    header: "Dernière commande",
    cell: (client: Client) => (
      <span className="text-muted-foreground">
        {client.lastOrder !== "-" 
          ? new Date(client.lastOrder).toLocaleDateString("fr-FR")
          : "-"
        }
      </span>
    ),
  },
  {
    key: "actions" as const,
    header: "",
    cell: (client: Client) => (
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
          <DropdownMenuItem asChild>
            <Link href={`/clients/${client.id}`}>
              <Eye className="mr-2 h-4 w-4" />
              Voir fiche
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Pencil className="mr-2 h-4 w-4" />
            Modifier
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Mail className="mr-2 h-4 w-4" />
            Envoyer email
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Phone className="mr-2 h-4 w-4" />
            Appeler
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive focus:text-destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Supprimer
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    className: "w-[50px]",
  },
]

export default function ClientsPage() {
  const stats = {
    total: clients.length,
    active: clients.filter(c => c.status === "active").length,
    prospects: clients.filter(c => c.status === "prospect").length,
    totalRevenue: clients.reduce((sum, c) => sum + c.totalSpent, 0),
    totalDebt: clients.reduce((sum, c) => sum + c.balance, 0),
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
              Gestion des Clients
            </h1>
            <p className="text-muted-foreground">
              Gérez votre portefeuille clients
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Link href="/clients/nouveau">
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau client
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total clients</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-success/10 p-2">
                  <Users className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Clients actifs</p>
                  <p className="text-2xl font-bold">{stats.active}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-chart-2/10 p-2">
                  <Users className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Prospects</p>
                  <p className="text-2xl font-bold">{stats.prospects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-chart-3/10 p-2">
                  <TrendingUp className="h-5 w-5 text-chart-3" />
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
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning/10 p-2">
                  <CreditCard className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Créances</p>
                  <p className="text-2xl font-bold">
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 0,
                    }).format(stats.totalDebt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Clients Table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Liste des clients</CardTitle>
                <CardDescription>
                  Tous vos clients et prospects
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filtres
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={clients}
              searchKey="name"
              searchPlaceholder="Rechercher un client..."
            />
          </CardContent>
        </Card>

        {/* Clients with Outstanding Balance */}
        {stats.totalDebt > 0 && (
          <Card className="border-warning/50 bg-warning/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-warning">
                <AlertTriangle className="h-5 w-5" />
                Clients avec solde dû
              </CardTitle>
              <CardDescription>
                {clients.filter(c => c.balance > 0).length} client(s) avec des paiements en attente
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {clients
                  .filter(c => c.balance > 0)
                  .sort((a, b) => b.balance - a.balance)
                  .map(client => (
                    <div
                      key={client.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-background p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {client.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="text-xs text-muted-foreground">{client.company}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-warning">
                          {new Intl.NumberFormat("fr-FR", {
                            style: "currency",
                            currency: "EUR",
                          }).format(client.balance)}
                        </p>
                        <Button size="sm" variant="ghost" className="h-auto p-0 text-xs text-primary">
                          Relancer
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  )
}
