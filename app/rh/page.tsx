"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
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
  Users,
  UserPlus,
  Calendar,
  Clock,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Award,
  TrendingUp,
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import Loading from "./loading"

const employees = [
  {
    id: "EMP-001",
    name: "Marie Dupont",
    email: "marie.dupont@neogest.fr",
    phone: "+33 6 12 34 56 78",
    role: "Directrice Commerciale",
    department: "Commercial",
    status: "actif",
    startDate: "2020-03-15",
    avatar: "",
    performance: 95,
  },
  {
    id: "EMP-002",
    name: "Thomas Bernard",
    email: "thomas.bernard@neogest.fr",
    phone: "+33 6 98 76 54 32",
    role: "Developpeur Senior",
    department: "Technique",
    status: "actif",
    startDate: "2021-06-01",
    avatar: "",
    performance: 88,
  },
  {
    id: "EMP-003",
    name: "Sophie Martin",
    email: "sophie.martin@neogest.fr",
    phone: "+33 6 11 22 33 44",
    role: "Responsable RH",
    department: "Ressources Humaines",
    status: "actif",
    startDate: "2019-01-10",
    avatar: "",
    performance: 92,
  },
  {
    id: "EMP-004",
    name: "Lucas Petit",
    email: "lucas.petit@neogest.fr",
    phone: "+33 6 55 66 77 88",
    role: "Commercial",
    department: "Commercial",
    status: "conge",
    startDate: "2022-09-01",
    avatar: "",
    performance: 78,
  },
  {
    id: "EMP-005",
    name: "Emma Leroy",
    email: "emma.leroy@neogest.fr",
    phone: "+33 6 99 88 77 66",
    role: "Comptable",
    department: "Finance",
    status: "actif",
    startDate: "2021-02-15",
    avatar: "",
    performance: 85,
  },
]

const leaveRequests = [
  {
    id: "ABS-001",
    employee: "Lucas Petit",
    type: "Conges payes",
    startDate: "2024-01-20",
    endDate: "2024-01-27",
    days: 6,
    status: "approuve",
  },
  {
    id: "ABS-002",
    employee: "Marie Dupont",
    type: "RTT",
    startDate: "2024-01-22",
    endDate: "2024-01-22",
    days: 1,
    status: "en attente",
  },
  {
    id: "ABS-003",
    employee: "Thomas Bernard",
    type: "Teletravail",
    startDate: "2024-01-19",
    endDate: "2024-01-19",
    days: 1,
    status: "approuve",
  },
]

const stats = [
  {
    title: "Employes actifs",
    value: "24",
    change: "+2",
    icon: Users,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Nouveaux ce mois",
    value: "3",
    change: "+50%",
    icon: UserPlus,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "En conges",
    value: "4",
    change: "16.7%",
    icon: Calendar,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
  {
    title: "Performance moy.",
    value: "87%",
    change: "+5%",
    icon: TrendingUp,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
]

const departments = [
  { name: "Commercial", count: 8, color: "bg-blue-500" },
  { name: "Technique", count: 6, color: "bg-emerald-500" },
  { name: "Finance", count: 4, color: "bg-purple-500" },
  { name: "RH", count: 3, color: "bg-amber-500" },
  { name: "Marketing", count: 3, color: "bg-rose-500" },
]

export default function HRPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const searchParams = useSearchParams()

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <Suspense fallback={<Loading />}>
      <AppShell>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Ressources Humaines
              </h1>
              <p className="text-muted-foreground">
                Gerez votre equipe et suivez les performances
              </p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Nouvel employe
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Ajouter un employe</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Prenom</Label>
                      <Input id="firstName" placeholder="Marie" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom</Label>
                      <Input id="lastName" placeholder="Dupont" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="marie.dupont@neogest.fr"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telephone</Label>
                      <Input id="phone" placeholder="+33 6 12 34 56 78" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="role">Poste</Label>
                      <Input id="role" placeholder="Developpeur" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Departement</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="technique">Technique</SelectItem>
                          <SelectItem value="finance">Finance</SelectItem>
                          <SelectItem value="rh">Ressources Humaines</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Date d&apos;embauche</Label>
                      <Input id="startDate" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salary">Salaire brut annuel</Label>
                      <Input id="salary" placeholder="45 000 €" />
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

          {/* Main Content */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Employees List */}
            <div className="lg:col-span-2">
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle>Equipe</CardTitle>
                    <div className="relative w-full sm:w-64">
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
                  <div className="space-y-4">
                    {filteredEmployees.map((employee) => (
                      <div
                        key={employee.id}
                        className="flex items-center justify-between rounded-lg border border-border/50 p-4 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {employee.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-foreground">
                                {employee.name}
                              </p>
                              <Badge
                                variant={
                                  employee.status === "actif" ? "default" : "secondary"
                                }
                                className={
                                  employee.status === "actif"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "bg-amber-500/10 text-amber-400"
                                }
                              >
                                {employee.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {employee.role}
                            </p>
                            <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Briefcase className="h-3 w-3" />
                                {employee.department}
                              </span>
                              <span className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                {employee.email}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="hidden text-right sm:block">
                            <p className="text-sm font-medium text-foreground">
                              Performance
                            </p>
                            <div className="mt-1 flex items-center gap-2">
                              <Progress
                                value={employee.performance}
                                className="h-2 w-20"
                              />
                              <span className="text-sm text-muted-foreground">
                                {employee.performance}%
                              </span>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Voir profil</DropdownMenuItem>
                              <DropdownMenuItem>Modifier</DropdownMenuItem>
                              <DropdownMenuItem>Historique</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                Desactiver
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Departments */}
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Departements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departments.map((dept) => (
                      <div key={dept.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`h-3 w-3 rounded-full ${dept.color}`} />
                          <span className="text-sm text-foreground">{dept.name}</span>
                        </div>
                        <Badge variant="secondary">{dept.count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Leave Requests */}
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Demandes de conges</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaveRequests.map((request) => (
                      <div
                        key={request.id}
                        className="rounded-lg border border-border/50 p-3"
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-foreground">
                            {request.employee}
                          </p>
                          <Badge
                            className={
                              request.status === "approuve"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : "bg-amber-500/10 text-amber-400"
                            }
                          >
                            {request.status}
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {request.type}
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(request.startDate).toLocaleDateString("fr-FR")} -{" "}
                            {new Date(request.endDate).toLocaleDateString("fr-FR")}
                          </span>
                          <span className="text-primary">({request.days} jours)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AppShell>
    </Suspense>
  )
}
