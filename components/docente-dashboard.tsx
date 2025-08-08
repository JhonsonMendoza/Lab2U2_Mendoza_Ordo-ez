"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { BookOpen, Users, FileText, Settings, LogOut, Download } from "lucide-react"
import { useBitacoras } from "@/hooks/useBitacoras"

interface User {
  id: string
  username: string
  name: string
  role: "docente" | "estudiante"
  email: string
}

interface DocenteDashboardProps {
  user: User
}

export function DocenteDashboard({ user }: DocenteDashboardProps) {
  const { logout } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")
  const [reportes, setReportes] = useState<any[]>([])

  const materias = [
    { id: 1, nombre: "Química Orgánica", codigo: "QUI-301", estudiantes: 25 },
    { id: 2, nombre: "Física Experimental", codigo: "FIS-201", estudiantes: 30 },
  ]

  const { bitacoras } = useBitacoras(user.id)

  // Cargar reportes de problemas solo si es docente
  useEffect(() => {
    if (user.role === "docente") {
      fetch("http://localhost:3001/reportes-problemas")
        .then(res => res.json())
        .then(data => setReportes(data.data || []))
        .catch(err => console.error("Error al cargar reportes:", err))
    }
  }, [user.role])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Panel Docente</h1>
              <p className="text-gray-600">Bienvenido, {user.name}</p>
            </div>
            <Button variant="outline" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="materias">Materias</TabsTrigger>
            <TabsTrigger value="bitacoras">Bitácoras</TabsTrigger>
            <TabsTrigger value="perfil">Perfil</TabsTrigger>
          </TabsList>

          {/* OVERVIEW */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Cards resumen */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Materias</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{materias.length}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Estudiantes</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {materias.reduce((sum, materia) => sum + materia.estudiantes, 0)}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Bitácoras Pendientes</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {bitacoras.filter((b) => b.estado === "pendiente").length}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bitácoras recientes */}
            <Card>
              <CardHeader>
                <CardTitle>Bitácoras Recientes</CardTitle>
                <CardDescription>Últimas actividades de los estudiantes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bitacoras.map((bitacora) => (
                    <div key={bitacora.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{bitacora.titulo_laboratorio}</p>
                        <p className="text-sm text-gray-600">{bitacora.tema}</p>
                        <p className="text-xs text-gray-500">{bitacora.fecha_bitacora}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            bitacora.estado === "completada"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {bitacora.estado}
                        </span>
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reportes de problemas */}
            {user.role === "docente" && reportes.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Reportes de Problemas de Estudiantes</CardTitle>
                  <CardDescription>Alertas enviadas por los estudiantes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {reportes.map((r) => (
                      <li key={r.id} className="border rounded p-3 bg-red-50">
                        <strong>Estudiante ID:</strong> {r.estudiante_id}<br />
                        <strong>Problema:</strong> {r.problema}<br />
                        <span className="text-xs text-gray-500">
                          {new Date(r.fecha).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* El resto de las pestañas igual que antes */}
          {/* ... MATERIAS, BITÁCORAS, PERFIL ... */}
        </Tabs>
      </div>
    </div>
  )
}
