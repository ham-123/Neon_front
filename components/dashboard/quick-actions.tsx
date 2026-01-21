"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Plus,
  FileText,
  Package,
  Users,
  ShoppingCart,
  BarChart3,
  Download,
  Upload,
} from "lucide-react"
import Link from "next/link"

const actions = [
  {
    name: "Nouvelle commande",
    description: "Créer une commande client",
    icon: ShoppingCart,
    href: "/ventes/nouvelle",
    color: "bg-primary/10 text-primary hover:bg-primary/20",
  },
  {
    name: "Nouvelle facture",
    description: "Générer une facture",
    icon: FileText,
    href: "/comptabilite/factures/nouvelle",
    color: "bg-chart-2/10 text-chart-2 hover:bg-chart-2/20",
  },
  {
    name: "Ajouter produit",
    description: "Ajouter au stock",
    icon: Package,
    href: "/stock/nouveau",
    color: "bg-chart-3/10 text-chart-3 hover:bg-chart-3/20",
  },
  {
    name: "Nouveau client",
    description: "Enregistrer un client",
    icon: Users,
    href: "/clients/nouveau",
    color: "bg-chart-4/10 text-chart-4 hover:bg-chart-4/20",
  },
]

const secondaryActions = [
  {
    name: "Rapport ventes",
    icon: BarChart3,
    href: "/rapports/ventes",
  },
  {
    name: "Exporter données",
    icon: Download,
    href: "/parametres/export",
  },
  {
    name: "Importer données",
    icon: Upload,
    href: "/parametres/import",
  },
]

interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle>Actions rapides</CardTitle>
        <CardDescription>Accédez rapidement aux fonctions principales</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link key={action.name} href={action.href}>
              <Button
                variant="ghost"
                className={cn(
                  "h-auto w-full flex-col items-start gap-2 p-4",
                  action.color
                )}
              >
                <action.icon className="h-5 w-5" />
                <div className="text-left">
                  <p className="text-sm font-medium">{action.name}</p>
                  <p className="text-xs opacity-70">{action.description}</p>
                </div>
              </Button>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {secondaryActions.map((action) => (
            <Link key={action.name} href={action.href}>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <action.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{action.name}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
