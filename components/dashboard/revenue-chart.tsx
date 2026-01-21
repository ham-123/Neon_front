"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"
import { cn } from "@/lib/utils"

const data = [
  { month: "Jan", revenue: 45000, lastYear: 38000 },
  { month: "Fév", revenue: 52000, lastYear: 42000 },
  { month: "Mar", revenue: 48000, lastYear: 45000 },
  { month: "Avr", revenue: 61000, lastYear: 48000 },
  { month: "Mai", revenue: 55000, lastYear: 52000 },
  { month: "Juin", revenue: 67000, lastYear: 55000 },
  { month: "Juil", revenue: 72000, lastYear: 58000 },
  { month: "Août", revenue: 58000, lastYear: 48000 },
  { month: "Sep", revenue: 78000, lastYear: 62000 },
  { month: "Oct", revenue: 85000, lastYear: 68000 },
  { month: "Nov", revenue: 92000, lastYear: 75000 },
  { month: "Déc", revenue: 98000, lastYear: 82000 },
]

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    value: number
    dataKey: string
    color: string
  }>
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-popover p-3 shadow-lg">
        <p className="mb-2 font-medium">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground">
              {entry.dataKey === "revenue" ? "Cette année" : "Année dernière"}:
            </span>
            <span className="font-medium">
              {new Intl.NumberFormat("fr-FR", {
                style: "currency",
                currency: "EUR",
                maximumFractionDigits: 0,
              }).format(entry.value)}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

interface RevenueChartProps {
  className?: string
}

export function RevenueChart({ className }: RevenueChartProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle>Évolution du chiffre d'affaires</CardTitle>
        <CardDescription>Comparaison avec l'année précédente</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.15 165)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.15 165)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorLastYear" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.70 0.15 250)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="oklch(0.70 0.15 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.25 0.005 285)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                tickFormatter={(value) => `${value / 1000}k`}
                dx={-10}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="lastYear"
                stroke="oklch(0.70 0.15 250)"
                strokeWidth={2}
                fill="url(#colorLastYear)"
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="oklch(0.65 0.15 165)"
                strokeWidth={2}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">Cette année</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-chart-2" />
            <span className="text-sm text-muted-foreground">Année dernière</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
