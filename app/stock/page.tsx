"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Filter,
  ArrowUpDown,
  Box,
} from "lucide-react"
import Link from "next/link"

type StockStatus = "in_stock" | "low_stock" | "out_of_stock"

interface Product {
  id: string
  sku: string
  name: string
  category: string
  quantity: number
  minStock: number
  unitPrice: number
  costPrice: number
  status: StockStatus
  lastRestock: string
}

const products: Product[] = [
  {
    id: "1",
    sku: "PRD-001",
    name: "Laptop Pro 15\"",
    category: "Électronique",
    quantity: 25,
    minStock: 10,
    unitPrice: 1500,
    costPrice: 1100,
    status: "in_stock",
    lastRestock: "2024-01-15",
  },
  {
    id: "2",
    sku: "PRD-002",
    name: "Bureau ergonomique",
    category: "Mobilier",
    quantity: 8,
    minStock: 15,
    unitPrice: 500,
    costPrice: 350,
    status: "low_stock",
    lastRestock: "2024-01-10",
  },
  {
    id: "3",
    sku: "PRD-003",
    name: "Écran 27\" 4K",
    category: "Électronique",
    quantity: 32,
    minStock: 20,
    unitPrice: 600,
    costPrice: 420,
    status: "in_stock",
    lastRestock: "2024-01-18",
  },
  {
    id: "4",
    sku: "PRD-004",
    name: "Chaise de bureau",
    category: "Mobilier",
    quantity: 0,
    minStock: 25,
    unitPrice: 400,
    costPrice: 280,
    status: "out_of_stock",
    lastRestock: "2024-01-05",
  },
  {
    id: "5",
    sku: "PRD-005",
    name: "Clavier mécanique",
    category: "Électronique",
    quantity: 67,
    minStock: 30,
    unitPrice: 150,
    costPrice: 95,
    status: "in_stock",
    lastRestock: "2024-01-20",
  },
  {
    id: "6",
    sku: "PRD-006",
    name: "Souris sans fil",
    category: "Électronique",
    quantity: 5,
    minStock: 40,
    unitPrice: 80,
    costPrice: 45,
    status: "low_stock",
    lastRestock: "2024-01-12",
  },
  {
    id: "7",
    sku: "PRD-007",
    name: "Webcam HD",
    category: "Électronique",
    quantity: 45,
    minStock: 20,
    unitPrice: 120,
    costPrice: 75,
    status: "in_stock",
    lastRestock: "2024-01-16",
  },
  {
    id: "8",
    sku: "PRD-008",
    name: "Lampe de bureau LED",
    category: "Mobilier",
    quantity: 3,
    minStock: 15,
    unitPrice: 65,
    costPrice: 35,
    status: "low_stock",
    lastRestock: "2024-01-08",
  },
]

const categories = [
  { id: "1", name: "Électronique", count: 5 },
  { id: "2", name: "Mobilier", count: 3 },
  { id: "3", name: "Fournitures", count: 8 },
  { id: "4", name: "Services", count: 2 },
]

const statusConfig: Record<StockStatus, { label: string; className: string; icon: typeof Package }> = {
  in_stock: { label: "En stock", className: "bg-success/10 text-success", icon: Package },
  low_stock: { label: "Stock faible", className: "bg-warning/10 text-warning", icon: AlertTriangle },
  out_of_stock: { label: "Rupture", className: "bg-destructive/10 text-destructive", icon: AlertTriangle },
}

const columns = [
  {
    key: "sku" as const,
    header: "SKU",
    cell: (product: Product) => (
      <span className="font-mono text-xs text-muted-foreground">{product.sku}</span>
    ),
  },
  {
    key: "name" as const,
    header: "Produit",
    cell: (product: Product) => (
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
          <Package className="h-5 w-5 text-muted-foreground" />
        </div>
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="text-xs text-muted-foreground">{product.category}</p>
        </div>
      </div>
    ),
  },
  {
    key: "quantity" as const,
    header: "Quantité",
    cell: (product: Product) => {
      const percentage = Math.min((product.quantity / product.minStock) * 100, 100)
      return (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{product.quantity}</span>
            <span className="text-xs text-muted-foreground">min: {product.minStock}</span>
          </div>
          <Progress 
            value={percentage} 
            className={`h-1.5 ${product.status === "out_of_stock" ? "[&>div]:bg-destructive" : product.status === "low_stock" ? "[&>div]:bg-warning" : ""}`}
          />
        </div>
      )
    },
  },
  {
    key: "unitPrice" as const,
    header: "Prix vente",
    cell: (product: Product) => (
      <span className="font-medium">
        {new Intl.NumberFormat("fr-FR", {
          style: "currency",
          currency: "EUR",
        }).format(product.unitPrice)}
      </span>
    ),
  },
  {
    key: "costPrice" as const,
    header: "Prix achat",
    cell: (product: Product) => (
      <span className="text-muted-foreground">
        {new Intl.NumberFormat("fr-FR", {
          style: "currency",
          currency: "EUR",
        }).format(product.costPrice)}
      </span>
    ),
  },
  {
    key: "status" as const,
    header: "Statut",
    cell: (product: Product) => {
      const config = statusConfig[product.status]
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
    cell: (product: Product) => (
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
            <Plus className="mr-2 h-4 w-4" />
            Réapprovisionner
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BarChart3 className="mr-2 h-4 w-4" />
            Historique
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

export default function StockPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [restockDialogOpen, setRestockDialogOpen] = useState(false)

  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter(product => product.status === activeTab)

  const stats = {
    total: products.length,
    inStock: products.filter(p => p.status === "in_stock").length,
    lowStock: products.filter(p => p.status === "low_stock").length,
    outOfStock: products.filter(p => p.status === "out_of_stock").length,
    totalValue: products.reduce((sum, p) => sum + (p.quantity * p.costPrice), 0),
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
              Gestion du Stock
            </h1>
            <p className="text-muted-foreground">
              Gérez vos produits et inventaire
            </p>
          </div>
          <div className="flex gap-2">
            <Dialog open={restockDialogOpen} onOpenChange={setRestockDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  Mouvement stock
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Mouvement de stock</DialogTitle>
                  <DialogDescription>
                    Enregistrer une entrée ou sortie de stock
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Type de mouvement</Label>
                    <Select defaultValue="in">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="in">Entrée (Réapprovisionnement)</SelectItem>
                        <SelectItem value="out">Sortie (Ajustement)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Produit</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un produit" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map(product => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} ({product.quantity} en stock)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Quantité</Label>
                    <Input type="number" min={1} defaultValue={1} />
                  </div>
                  <div className="space-y-2">
                    <Label>Motif (optionnel)</Label>
                    <Input placeholder="Ex: Livraison fournisseur #123" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setRestockDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button onClick={() => setRestockDialogOpen(false)}>
                    Enregistrer
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Link href="/stock/nouveau">
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau produit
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
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total produits</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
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
                  <p className="text-sm text-muted-foreground">En stock</p>
                  <p className="text-2xl font-bold">{stats.inStock}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning/10 p-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Stock faible</p>
                  <p className="text-2xl font-bold">{stats.lowStock}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-destructive/10 p-2">
                  <TrendingDown className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rupture</p>
                  <p className="text-2xl font-bold">{stats.outOfStock}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-chart-2/10 p-2">
                  <Box className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valeur stock</p>
                  <p className="text-2xl font-bold">
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 0,
                    }).format(stats.totalValue)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Categories */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-base">Catégories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  className="flex w-full items-center justify-between rounded-lg p-2 text-left transition-colors hover:bg-muted/50"
                >
                  <span className="text-sm">{category.name}</span>
                  <Badge variant="secondary">{category.count}</Badge>
                </button>
              ))}
              <Button variant="ghost" className="w-full justify-start text-muted-foreground" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle catégorie
              </Button>
            </CardContent>
          </Card>

          {/* Products Table */}
          <Card className="lg:col-span-3">
            <CardHeader className="pb-3">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Liste des produits</CardTitle>
                  <CardDescription>
                    Tous vos produits et leur niveau de stock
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
                  <TabsTrigger value="all">Tous ({products.length})</TabsTrigger>
                  <TabsTrigger value="in_stock">En stock ({stats.inStock})</TabsTrigger>
                  <TabsTrigger value="low_stock">
                    <AlertTriangle className="mr-1 h-3 w-3" />
                    Faible ({stats.lowStock})
                  </TabsTrigger>
                  <TabsTrigger value="out_of_stock">Rupture ({stats.outOfStock})</TabsTrigger>
                </TabsList>
                <TabsContent value={activeTab} className="mt-0">
                  <DataTable
                    columns={columns}
                    data={filteredProducts}
                    searchKey="name"
                    searchPlaceholder="Rechercher un produit..."
                    pageSize={5}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        {stats.lowStock + stats.outOfStock > 0 && (
          <Card className="border-warning/50 bg-warning/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-warning">
                <AlertTriangle className="h-5 w-5" />
                Alertes de stock
              </CardTitle>
              <CardDescription>
                {stats.lowStock + stats.outOfStock} produit(s) nécessitent votre attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {products
                  .filter(p => p.status !== "in_stock")
                  .map(product => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-background p-3"
                    >
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {product.quantity} / {product.minStock} unités
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        Réapprovisionner
                      </Button>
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
