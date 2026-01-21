"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Plus,
  Search,
  MoreHorizontal,
  FolderKanban,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Users,
  Target,
  TrendingUp,
  LayoutGrid,
  List,
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

const projects = [
  {
    id: "PRJ-001",
    name: "Refonte Site Web",
    description: "Migration vers Next.js et nouveau design",
    client: "Tech Solutions",
    status: "en cours",
    priority: "haute",
    progress: 65,
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    budget: 45000,
    spent: 28500,
    team: [
      { name: "Marie D.", avatar: "" },
      { name: "Thomas B.", avatar: "" },
      { name: "Sophie M.", avatar: "" },
    ],
    tasks: { total: 24, completed: 16 },
  },
  {
    id: "PRJ-002",
    name: "Application Mobile",
    description: "Developpement app iOS/Android",
    client: "StartUp Innovation",
    status: "en cours",
    priority: "haute",
    progress: 40,
    startDate: "2024-01-15",
    endDate: "2024-05-30",
    budget: 85000,
    spent: 32000,
    team: [
      { name: "Lucas P.", avatar: "" },
      { name: "Emma L.", avatar: "" },
    ],
    tasks: { total: 48, completed: 19 },
  },
  {
    id: "PRJ-003",
    name: "Integration CRM",
    description: "Connexion avec Salesforce",
    client: "Commerce Plus",
    status: "planifie",
    priority: "moyenne",
    progress: 0,
    startDate: "2024-02-01",
    endDate: "2024-03-15",
    budget: 15000,
    spent: 0,
    team: [{ name: "Thomas B.", avatar: "" }],
    tasks: { total: 12, completed: 0 },
  },
  {
    id: "PRJ-004",
    name: "Audit Securite",
    description: "Test de penetration et rapport",
    client: "Digital Agency",
    status: "termine",
    priority: "haute",
    progress: 100,
    startDate: "2023-12-01",
    endDate: "2024-01-10",
    budget: 12000,
    spent: 11200,
    team: [
      { name: "Sophie M.", avatar: "" },
      { name: "Marie D.", avatar: "" },
    ],
    tasks: { total: 8, completed: 8 },
  },
]

const stats = [
  {
    title: "Projets actifs",
    value: "8",
    change: "+2",
    icon: FolderKanban,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Taches completees",
    value: "156",
    change: "+23 cette semaine",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Budget total",
    value: "157K €",
    change: "72% utilise",
    icon: Target,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Delai moyen",
    value: "92%",
    change: "dans les temps",
    icon: Clock,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "en cours":
      return "bg-blue-500/10 text-blue-400"
    case "termine":
      return "bg-emerald-500/10 text-emerald-400"
    case "planifie":
      return "bg-amber-500/10 text-amber-400"
    case "en pause":
      return "bg-rose-500/10 text-rose-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "haute":
      return "bg-rose-500/10 text-rose-400"
    case "moyenne":
      return "bg-amber-500/10 text-amber-400"
    case "basse":
      return "bg-emerald-500/10 text-emerald-400"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const Loading = () => null

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Projets</h1>
            <p className="text-muted-foreground">
              Gerez vos projets et suivez leur avancement
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Nouveau projet
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Creer un projet</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="projectName">Nom du projet</Label>
                  <Input id="projectName" placeholder="Refonte Site Web" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Decrivez le projet..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="client">Client</Label>
                    <Input id="client" placeholder="Tech Solutions" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priorite</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="haute">Haute</SelectItem>
                        <SelectItem value="moyenne">Moyenne</SelectItem>
                        <SelectItem value="basse">Basse</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Date de debut</Label>
                    <Input id="startDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">Date de fin</Label>
                    <Input id="endDate" type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget</Label>
                  <Input id="budget" placeholder="45 000 €" />
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button onClick={() => setIsDialogOpen(false)}>
                    Creer le projet
                  </Button>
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
                  <span className="text-xs text-muted-foreground">{stat.change}</span>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters & View Toggle */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un projet..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Projects Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="border-border/50 bg-card/50 backdrop-blur transition-all hover:border-primary/50"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {project.client}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Voir details</DropdownMenuItem>
                        <DropdownMenuItem>Modifier</DropdownMenuItem>
                        <DropdownMenuItem>Dupliquer</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Archiver
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                    <Badge className={getPriorityColor(project.priority)}>
                      {project.priority}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>

                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progression</span>
                      <span className="font-medium text-foreground">
                        {project.progress}%
                      </span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  {/* Tasks */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4" />
                      {project.tasks.completed}/{project.tasks.total} taches
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(project.endDate).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>

                  {/* Budget */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Budget</span>
                      <span className="text-foreground">
                        {project.spent.toLocaleString("fr-FR")} € /{" "}
                        {project.budget.toLocaleString("fr-FR")} €
                      </span>
                    </div>
                    <Progress
                      value={(project.spent / project.budget) * 100}
                      className="h-2"
                    />
                  </div>

                  {/* Team */}
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {project.team.map((member, idx) => (
                        <Avatar
                          key={idx}
                          className="h-8 w-8 border-2 border-background"
                        >
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-primary/10 text-xs text-primary">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <Button variant="ghost" size="sm">
                      Voir plus
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between p-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          project.status === "en cours"
                            ? "bg-blue-500/10"
                            : project.status === "termine"
                              ? "bg-emerald-500/10"
                              : "bg-amber-500/10"
                        }`}
                      >
                        <FolderKanban
                          className={`h-5 w-5 ${
                            project.status === "en cours"
                              ? "text-blue-400"
                              : project.status === "termine"
                                ? "text-emerald-400"
                                : "text-amber-400"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{project.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {project.client}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden items-center gap-2 md:flex">
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                        <Badge className={getPriorityColor(project.priority)}>
                          {project.priority}
                        </Badge>
                      </div>
                      <div className="hidden w-32 sm:block">
                        <Progress value={project.progress} className="h-2" />
                        <p className="mt-1 text-xs text-muted-foreground">
                          {project.progress}% complete
                        </p>
                      </div>
                      <div className="flex -space-x-2">
                        {project.team.slice(0, 3).map((member, idx) => (
                          <Avatar
                            key={idx}
                            className="h-8 w-8 border-2 border-background"
                          >
                            <AvatarFallback className="bg-primary/10 text-xs text-primary">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Voir details</DropdownMenuItem>
                          <DropdownMenuItem>Modifier</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Archiver
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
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

export const dynamic = "force-dynamic"
export const SuspenseBoundary = () => (
  <Suspense fallback={<Loading />}>
    <ProjectsPage />
  </Suspense>
)
