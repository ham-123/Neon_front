"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  Plus,
  Trash2,
  Search,
  Package,
  User,
  Calendar,
  CreditCard,
  Save,
  Send,
} from "lucide-react"
import Link from "next/link"

interface OrderItem {
  id: string
  productId: string
  name: string
  quantity: number
  unitPrice: number
  total: number
}

const clients = [
  { id: "1", name: "ABC Corporation", email: "contact@abc.com" },
  { id: "2", name: "Tech Solutions SARL", email: "info@techsol.fr" },
  { id: "3", name: "Digital Agency", email: "hello@digital.fr" },
  { id: "4", name: "Entreprise XYZ", email: "contact@xyz.com" },
]

const products = [
  { id: "1", name: "Laptop Pro 15\"", price: 1500, stock: 25 },
  { id: "2", name: "Bureau ergonomique", price: 500, stock: 18 },
  { id: "3", name: "Écran 27\" 4K", price: 600, stock: 32 },
  { id: "4", name: "Chaise de bureau", price: 400, stock: 45 },
  { id: "5", name: "Clavier mécanique", price: 150, stock: 67 },
  { id: "6", name: "Souris sans fil", price: 80, stock: 120 },
]

export default function NewOrderPage() {
  const [selectedClient, setSelectedClient] = useState("")
  const [items, setItems] = useState<OrderItem[]>([])
  const [selectedProduct, setSelectedProduct] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")

  const addItem = () => {
    if (!selectedProduct) return
    
    const product = products.find(p => p.id === selectedProduct)
    if (!product) return

    const existingItem = items.find(item => item.productId === selectedProduct)
    if (existingItem) {
      setItems(items.map(item => 
        item.productId === selectedProduct
          ? { ...item, quantity: item.quantity + quantity, total: (item.quantity + quantity) * item.unitPrice }
          : item
      ))
    } else {
      const newItem: OrderItem = {
        id: Date.now().toString(),
        productId: product.id,
        name: product.name,
        quantity,
        unitPrice: product.price,
        total: product.price * quantity,
      }
      setItems([...items, newItem])
    }
    setSelectedProduct("")
    setQuantity(1)
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return
    setItems(items.map(item =>
      item.id === id
        ? { ...item, quantity: newQuantity, total: newQuantity * item.unitPrice }
        : item
    ))
  }

  const subtotal = items.reduce((sum, item) => sum + item.total, 0)
  const tax = subtotal * 0.20
  const total = subtotal + tax

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/ventes">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
              Nouvelle commande
            </h1>
            <p className="text-muted-foreground">
              Créer une nouvelle commande client
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form */}
          <div className="space-y-6 lg:col-span-2">
            {/* Client Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Informations client
                </CardTitle>
                <CardDescription>
                  Sélectionnez le client pour cette commande
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Client</Label>
                    <Select value={selectedClient} onValueChange={setSelectedClient}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un client" />
                      </SelectTrigger>
                      <SelectContent>
                        {clients.map(client => (
                          <SelectItem key={client.id} value={client.id}>
                            {client.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Date de livraison souhaitée</Label>
                    <Input type="date" />
                  </div>
                </div>
                {selectedClient && (
                  <div className="mt-4 rounded-lg bg-muted/50 p-4">
                    <p className="text-sm font-medium">
                      {clients.find(c => c.id === selectedClient)?.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {clients.find(c => c.id === selectedClient)?.email}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Products */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Articles de la commande
                </CardTitle>
                <CardDescription>
                  Ajoutez les produits à commander
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add product form */}
                <div className="flex flex-col gap-3 rounded-lg border border-dashed border-border p-4 sm:flex-row sm:items-end">
                  <div className="flex-1 space-y-2">
                    <Label>Produit</Label>
                    <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un produit" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map(product => (
                          <SelectItem key={product.id} value={product.id}>
                            <div className="flex items-center justify-between gap-4">
                              <span>{product.name}</span>
                              <span className="text-muted-foreground">
                                {product.price} € • {product.stock} en stock
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-full space-y-2 sm:w-24">
                    <Label>Quantité</Label>
                    <Input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                    />
                  </div>
                  <Button onClick={addItem} disabled={!selectedProduct}>
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter
                  </Button>
                </div>

                {/* Items list */}
                {items.length > 0 ? (
                  <div className="space-y-2">
                    {items.map(item => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-lg bg-muted/50 p-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.unitPrice} € / unité
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              -
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                              className="h-8 w-16 text-center"
                            />
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </Button>
                          </div>
                          <p className="w-24 text-right font-medium">
                            {new Intl.NumberFormat("fr-FR", {
                              style: "currency",
                              currency: "EUR",
                            }).format(item.total)}
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border">
                    <p className="text-muted-foreground">
                      Aucun article ajouté
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment & Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Paiement & Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Mode de paiement</Label>
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Espèces</SelectItem>
                        <SelectItem value="card">Carte bancaire</SelectItem>
                        <SelectItem value="transfer">Virement</SelectItem>
                        <SelectItem value="check">Chèque</SelectItem>
                        <SelectItem value="credit">À crédit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Conditions de paiement</Label>
                    <Select defaultValue="immediate">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immédiat</SelectItem>
                        <SelectItem value="30">30 jours</SelectItem>
                        <SelectItem value="60">60 jours</SelectItem>
                        <SelectItem value="90">90 jours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Notes internes</Label>
                  <Textarea
                    placeholder="Ajouter des notes pour cette commande..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Récapitulatif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span>
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">TVA (20%)</span>
                    <span>
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format(tax)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total TTC</span>
                    <span>
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format(total)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 rounded-lg bg-muted/50 p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Articles</span>
                    <span>{items.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Quantité totale</span>
                    <span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button className="w-full" disabled={items.length === 0 || !selectedClient}>
                  <Send className="mr-2 h-4 w-4" />
                  Valider la commande
                </Button>
                <Button variant="outline" className="w-full bg-transparent" disabled={items.length === 0}>
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer brouillon
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
