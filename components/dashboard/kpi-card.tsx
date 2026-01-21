"use client"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface KPICardProps {
  title: string
  value: string
  change?: number
  changeLabel?: string
  icon: LucideIcon
  iconColor?: string
  loading?: boolean
  className?: string
}

export function KPICard({
  title,
  value,
  change,
  changeLabel = "vs mois dernier",
  icon: Icon,
  iconColor = "text-primary",
  loading = false,
  className,
}: KPICardProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0
  const isNeutral = change === 0

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        {loading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="h-8 w-32 rounded bg-muted" />
            <div className="h-3 w-20 rounded bg-muted" />
          </div>
        ) : (
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="text-2xl font-bold tracking-tight lg:text-3xl">{value}</p>
              {change !== undefined && (
                <div className="flex items-center gap-1.5">
                  {isPositive && (
                    <div className="flex items-center gap-1 text-success">
                      <TrendingUp className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">+{change}%</span>
                    </div>
                  )}
                  {isNegative && (
                    <div className="flex items-center gap-1 text-destructive">
                      <TrendingDown className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">{change}%</span>
                    </div>
                  )}
                  {isNeutral && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Minus className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">0%</span>
                    </div>
                  )}
                  <span className="text-xs text-muted-foreground">{changeLabel}</span>
                </div>
              )}
            </div>
            <div className={cn("rounded-lg bg-muted/50 p-3", iconColor)}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
