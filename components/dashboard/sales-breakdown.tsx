"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts"
import { cn } from "@/lib/utils"

const data = [
  { name: "Électronique", value: 35, color: "oklch(0.65 0.15 165)" },
  { name: "Mobilier", value: 25, color: "oklch(0.70 0.15 250)" },
  { name: "Fournitures", value: 20, color: "oklch(0.75 0.15 85)" },
  { name: "Services", value: 15, color: "oklch(0.65 0.18 330)" },
  { name: "Autres", value: 5, color: "oklch(0.70 0.15 45)" },
]

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    payload: {
      name: string
      value: number
      color: string
    }
  }>
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const entry = payload[0].payload
    return (
      <div className="rounded-lg border border-border bg-popover p-3 shadow-lg">
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="font-medium">{entry.name}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{entry.value}% des ventes</p>
      </div>
    )
  }
  return null
}

interface SalesBreakdownProps {
  className?: string
}

export function SalesBreakdown({ className }: SalesBreakdownProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle>Répartition des ventes</CardTitle>
        <CardDescription>Par catégorie de produits</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="truncate text-xs text-muted-foreground">
                {item.name} ({item.value}%)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
