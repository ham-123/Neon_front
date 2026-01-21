"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import {
  ShoppingCart,
  Package,
  CreditCard,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react"

type ActivityType = "order" | "payment" | "stock" | "client" | "alert"

interface Activity {
  id: string
  type: ActivityType
  title: string
  description: string
  time: string
  status?: "success" | "warning" | "pending"
}

const activities: Activity[] = [
  {
    id: "1",
    type: "order",
    title: "Nouvelle commande #1247",
    description: "Client ABC Corp - 12 articles",
    time: "Il y a 5 min",
    status: "pending",
  },
  {
    id: "2",
    type: "payment",
    title: "Paiement reçu",
    description: "Facture #5678 - 2,450 €",
    time: "Il y a 15 min",
    status: "success",
  },
  {
    id: "3",
    type: "stock",
    title: "Alerte stock faible",
    description: 'Produit "Laptop Pro 15" - 3 unités restantes',
    time: "Il y a 30 min",
    status: "warning",
  },
  {
    id: "4",
    type: "client",
    title: "Nouveau client enregistré",
    description: "Tech Solutions SARL",
    time: "Il y a 1h",
    status: "success",
  },
  {
    id: "5",
    type: "order",
    title: "Commande #1246 expédiée",
    description: "Client XYZ Industries",
    time: "Il y a 2h",
    status: "success",
  },
  {
    id: "6",
    type: "payment",
    title: "Paiement en attente",
    description: "Facture #5675 - 1,200 €",
    time: "Il y a 3h",
    status: "pending",
  },
  {
    id: "7",
    type: "alert",
    title: "Rappel échéance",
    description: "Facture #5670 - Échéance demain",
    time: "Il y a 4h",
    status: "warning",
  },
]

const typeIcons: Record<ActivityType, typeof ShoppingCart> = {
  order: ShoppingCart,
  payment: CreditCard,
  stock: Package,
  client: Users,
  alert: AlertTriangle,
}

const statusColors = {
  success: "text-success",
  warning: "text-warning",
  pending: "text-muted-foreground",
}

const statusIcons = {
  success: CheckCircle,
  warning: AlertTriangle,
  pending: Clock,
}

interface RecentActivityProps {
  className?: string
}

export function RecentActivity({ className }: RecentActivityProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle>Activités récentes</CardTitle>
        <CardDescription>Les dernières actions sur votre compte</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[350px] px-6 pb-6">
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const Icon = typeIcons[activity.type]
              const StatusIcon = activity.status ? statusIcons[activity.status] : null

              return (
                <div
                  key={activity.id}
                  className={cn(
                    "flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-muted/50",
                    "animate-fade-in opacity-0",
                    `stagger-${Math.min(index + 1, 5)}`
                  )}
                >
                  <div className="rounded-lg bg-muted p-2">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">{activity.title}</p>
                      {StatusIcon && activity.status && (
                        <StatusIcon
                          className={cn("h-3.5 w-3.5 shrink-0", statusColors[activity.status])}
                        />
                      )}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground/70">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
