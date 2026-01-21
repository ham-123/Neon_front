"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  ArrowLeft,
  Package,
  DollarSign,
  Box,
  Save,
  ImagePlus,
} from "lucide-react"
import Link from "next/link"

const categories = [
  { id: "1", name: "Électronique" },
  { id: "2", name: "Mobilier" },
  { id: "3", name: "Fournitures" },
  { id: "4", name: "Services" },
]

export default function NewProductPage() {
  const [trackStock, setTrackStock] = useState(true)

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/stock">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
              Nouveau produit
            </h1>
            <p className="text-muted-foreground">
              Ajouter un nouveau produit au stock
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form */}
          <div className="space-y-6 lg:col-span-2">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Informations générales
                </CardTitle>
                <CardDescription>
                  Informations de base du produit
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom du produit *</Label>
                    <Input id="name" placeholder="Ex: Laptop Pro 15 pouces" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU / Référence</Label>
                    <Input id="sku" placeholder="PRD-XXX" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="category">Catégorie *</Label>
                    <Select>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Sélectionner une catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand">Marque</Label>
                    <Input id="brand" placeholder="Ex: Apple" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Description détaillée du produit..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Tarification
                </CardTitle>
                <CardDescription>
                  Prix d'achat et de vente
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="costPrice">Prix d'achat HT *</Label>
                    <div className="relative">
                      <Input
                        id="costPrice"
                        type="number"
                        step="0.01"
                        min={0}
                        placeholder="0.00"
                        className="pr-8"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        €
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salePrice">Prix de vente HT *</Label>
                    <div className="relative">
                      <Input
                        id="salePrice"
                        type="number"
                        step="0.01"
                        min={0}
                        placeholder="0.00"
                        className="pr-8"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        €
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tax">Taux TVA</Label>
                    <Select defaultValue="20">
                      <SelectTrigger id="tax">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="20">20%</SelectItem>
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="5.5">5.5%</SelectItem>
                        <SelectItem value="0">0%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Marge brute estimée</span>
                    <span className="font-medium text-success">-- € (---%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stock */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Box className="h-5 w-5" />
                      Gestion du stock
                    </CardTitle>
                    <CardDescription>
                      Quantités et seuils d'alerte
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="trackStock" className="text-sm">
                      Suivre le stock
                    </Label>
                    <Switch
                      id="trackStock"
                      checked={trackStock}
                      onCheckedChange={setTrackStock}
                    />
                  </div>
                </div>
              </CardHeader>
              {trackStock && (
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Stock initial</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min={0}
                        defaultValue={0}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="minStock">Stock minimum (alerte)</Label>
                      <Input
                        id="minStock"
                        type="number"
                        min={0}
                        defaultValue={10}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxStock">Stock maximum</Label>
                      <Input
                        id="maxStock"
                        type="number"
                        min={0}
                        placeholder="Illimité"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="location">Emplacement</Label>
                      <Input id="location" placeholder="Ex: Rayon A - Étagère 3" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supplier">Fournisseur principal</Label>
                      <Select>
                        <SelectTrigger id="supplier">
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Tech Supplies Inc.</SelectItem>
                          <SelectItem value="2">Global Distribution</SelectItem>
                          <SelectItem value="3">Office Pro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-1">
            {/* Image */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Image du produit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 transition-colors hover:border-primary/50 hover:bg-muted/50">
                  <div className="text-center">
                    <ImagePlus className="mx-auto h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Cliquez pour ajouter
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG jusqu'à 5MB
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Statut</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Visibilité</Label>
                  <Select defaultValue="active">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Actif (en vente)</SelectItem>
                      <SelectItem value="draft">Brouillon</SelectItem>
                      <SelectItem value="archived">Archivé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="featured" className="text-sm">
                    Produit mis en avant
                  </Label>
                  <Switch id="featured" />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="space-y-2 pt-6">
                <Button className="w-full">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer le produit
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Enregistrer brouillon
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
