"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const products = [
  {
    id: "1",
    name: "Laptop Pro 15\"",
    category: "Électronique",
    sales: 145,
    revenue: 217500,
    progress: 100,
  },
  {
    id: "2",
    name: "Bureau ergonomique",
    category: "Mobilier",
    sales: 89,
    revenue: 44500,
    progress: 61,
  },
  {
    id: "3",
    name: "Écran 27\" 4K",
    category: "Électronique",
    sales: 76,
    revenue: 45600,
    progress: 52,
  },
  {
    id: "4",
    name: "Chaise de bureau",
    category: "Mobilier",
    sales: 68,
    revenue: 27200,
    progress: 47,
  },
  {
    id: "5",
    name: "Clavier mécanique",
    category: "Électronique",
    sales: 54,
    revenue: 8100,
    progress: 37,
  },
]

interface TopProductsProps {
  className?: string
}

export function TopProducts({ className }: TopProductsProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle>Produits les plus vendus</CardTitle>
        <CardDescription>Top 5 ce mois-ci</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={cn(
                "space-y-2 rounded-lg p-3 transition-colors hover:bg-muted/50",
                "animate-fade-in opacity-0",
                `stagger-${Math.min(index + 1, 5)}`
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      #{index + 1}
                    </span>
                    <p className="truncate text-sm font-medium">{product.name}</p>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px]">
                      {product.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {product.sales} ventes
                    </span>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-medium">
                  {new Intl.NumberFormat("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                    maximumFractionDigits: 0,
                  }).format(product.revenue)}
                </p>
              </div>
              <Progress value={product.progress} className="h-1.5" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
