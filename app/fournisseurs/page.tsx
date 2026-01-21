"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Plus,
  Search,
  MoreHorizontal,
  Building2,
  Phone,
  Mail,
  MapPin,
  TrendingUp,
  Package,
  Clock,
  Star,
} from "lucide-react"
import { useSearchParams } from "next/navigation"

const suppliers = [
  {
    id: "FRN-001",
    name: "TechPro Distribution",
    contact: "Marc Dupont",
    email: "contact@techpro.fr",
    phone: "+33 1 23 45 67 89",
    address: "15 Rue de l'Innovation, 75001 Paris",
    category: "Electronique",
    status: "actif",
    rating: 4.8,
    totalOrders: 156,
    totalSpent: 245000,
    avgDeliveryDays: 3,
  },
  {
    id: "FRN-002",
    name: "MobilePlus SARL",
    contact: "Sophie Martin",
    email: "sophie@mobileplus.fr",
    phone: "+33 1 98 76 54 32",
    address: "8 Avenue des Télécoms, 69001 Lyon",
    category: "Accessoires",
    status: "actif",
    rating: 4.5,
    totalOrders: 89,
    totalSpent: 78500,
    avgDeliveryDays: 2,
  },
  {
    id: "FRN-003",
    name: "Global Parts Inc",
    contact: "John Smith",
    email: "john@globalparts.com",
    phone: "+1 555 123 4567",
    address: "123 Tech Street, San Francisco, CA",
    category: "Composants",
    status: "actif",
    rating: 4.2,
    totalOrders: 45,
    totalSpent: 156000,
    avgDeliveryDays: 7,
  },
  {
    id: "FRN-004",
    name: "EcoTech Solutions",
    contact: "Marie Leroy",
    email: "marie@ecotech.fr",
    phone: "+33 4 56 78 90 12",
    address: "22 Rue Verte, 33000 Bordeaux",
    category: "Emballage",
    status: "inactif",
    rating: 3.9,
    totalOrders: 23,
    totalSpent: 12300,
    avgDeliveryDays: 4,
  },
]

const stats = [
  {
    title: "Fournisseurs actifs",
    value: "24",
    change: "+3",
    icon: Building2,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Commandes ce mois",
    value: "67",
    change: "+12%",
    icon: Package,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Total achats",
    value: "156 800 €",
    change: "+8.5%",
    icon: TrendingUp,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Delai moyen",
    value: "3.2 jours",
    change: "-0.5",
    icon: Clock,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
]

export default function SuppliersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const searchParams = useSearchParams()

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Fournisseurs</h1>
            <p className="text-muted-foreground">
              Gerez vos fournisseurs et leurs commandes
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Nouveau fournisseur
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Ajouter un fournisseur</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom de l&apos;entreprise</Label>
                    <Input id="name" placeholder="TechPro Distribution" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact principal</Label>
                    <Input id="contact" placeholder="Jean Dupont" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="contact@example.fr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telephone</Label>
                    <Input id="phone" placeholder="+33 1 23 45 67 89" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Textarea id="address" placeholder="Adresse complete" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Categorie</Label>
                    <Input id="category" placeholder="Electronique" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="siret">SIRET</Label>
                    <Input id="siret" placeholder="123 456 789 00001" />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button onClick={() => setIsDialogOpen(false)}>Enregistrer</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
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
                  <span className="text-xs text-emerald-400">{stat.change}</span>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Table */}
        <Card className="border-border/50 bg-card/50 backdrop-blur">
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Liste des fournisseurs</CardTitle>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead>Fournisseur</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Categorie</TableHead>
                    <TableHead>Note</TableHead>
                    <TableHead className="text-right">Total achats</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSuppliers.map((supplier) => (
                    <TableRow
                      key={supplier.id}
                      className="border-border/50 hover:bg-muted/50"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Building2 className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {supplier.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {supplier.id}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="text-sm text-foreground">{supplier.contact}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {supplier.email}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{supplier.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span className="font-medium">{supplier.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {supplier.totalSpent.toLocaleString("fr-FR")} €
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={supplier.status === "actif" ? "default" : "secondary"}
                          className={
                            supplier.status === "actif"
                              ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                              : ""
                          }
                        >
                          {supplier.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Voir details</DropdownMenuItem>
                            <DropdownMenuItem>Modifier</DropdownMenuItem>
                            <DropdownMenuItem>Nouvelle commande</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
