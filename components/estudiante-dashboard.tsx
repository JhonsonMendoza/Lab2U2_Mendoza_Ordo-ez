"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { BookOpen, FileText, Settings, LogOut } from "lucide-react"
import { EquipoForm } from "@/components/agregarEquipo-form"
import Swal from "sweetalert2"
import { Dialog } from "@headlessui/react"

interface User {
  id: number
  username?: string
  name: string
  role: "estudiante"
  email: string
}

interface EstudianteDashboardProps {
  user: User
}

export function EstudianteDashboard({ user }: EstudianteDashboardProps) {
  const { logout } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")
  const [showEquipoForm, setShowEquipoForm] = useState(false)

  const [materias, setMaterias] = useState<any[]>([])
  const [practicas, setPracticas] = useState<any[]>([])
  const [misBitacoras, setMisBitacoras] = useState<any[]>([])

  // Estado para reportar problemas
  const [showReportModal, setShowReportModal] = useState(false)
  const [problema, setProblema] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")

    // 1. Cargar inscripciones
    fetch(`http://localhost:3001/api/inscripciones-asignaturas?estudiante_id=${user.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(async (inscripcionesRes) => {
        const inscripciones = Array.isArray(inscripcionesRes) ? inscripcionesRes : inscripcionesRes.data || []

        const asignaturas = await Promise.all(
          inscripciones.map(async (insc: any) => {
            const res = await fetch(`http://localhost:3001/api/asignaturas/${insc.asignatura_id}`, {
              headers: { Authorization: `Bearer ${token}` }
            })
            const materiaRes = await res.json()
            return materiaRes.data || materiaRes
          })
        )
        setMaterias(asignaturas)

        // 2. Cargar guías
        let allGuias: any[] = []
        for (const asignatura of asignaturas) {
          if (!asignatura?.id) continue
          const res = await fetch(`http://localhost:3001/api/guias-laboratorio?asignatura_id=${asignatura.id}`, {
            headers: { Authorization: `Bearer ${token}` }
          })
          const guiasRes = await res.json()
          const guias = Array.isArray(guiasRes) ? guiasRes : guiasRes.data || []
          allGuias = allGuias.concat(guias)
        }
        setPracticas(allGuias)
      })
      .catch(err => console.error("Error fetch inscripciones:", err))

    // 3. Cargar bitácoras
    fetch(`http://localhost:3001/api/bitacoras?estudiante_id=${user.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(dataRes => {
        const bitacoras = Array.isArray(dataRes) ? dataRes : dataRes.data || []
        setMisBitacoras(bitacoras)
      })
      .catch(err => console.error("Error fetch bitacoras:", err))
  }, [user.id])

  const handleEquipoSubmit = async (form: any) => {
    const token = localStorage.getItem("token")

    const resEquipos = await fetch("http://localhost:3001/api/equipos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    })

    const resEquiposLab = await fetch("http://localhost:3001/api/equipos-laboratorio", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    })

    if (resEquipos.ok && resEquiposLab.ok) {
      Swal.fire({
        icon: "success",
        title: "Éxito",
        text: "Equipo agregado correctamente en ambas tablas",
      })
      setShowEquipoForm(false)
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al agregar equipo",
      })
    }
  }

  const handleReportarProblema = async () => {
    const token = localStorage.getItem("token")
  await fetch("http://localhost:3001/reportes-problemas", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    estudiante_id: user.id,
    problema,
  }),
})
    setShowReportModal(false)
    setProblema("")
    Swal.fire({
      icon: "success",
      title: "Reporte enviado",
      text: "Tu problema fue reportado al docente.",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Modal Reporte */}
      {showReportModal && (
        <Dialog
          open={showReportModal}
          onClose={() => setShowReportModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h2 className="text-lg font-bold mb-2">Reportar Problema</h2>
            <textarea
              className="w-full border rounded p-2 mb-4"
              rows={4}
              value={problema}
              onChange={(e) => setProblema(e.target.value)}
              placeholder="Describe el problema..."
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowReportModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handleReportarProblema} disabled={!problema.trim()}>
                Enviar
              </Button>
            </div>
          </div>
        </Dialog>
      )}

      {showEquipoForm && (
        <EquipoForm
          guias={practicas}
          onClose={() => setShowEquipoForm(false)}
          onSubmit={handleEquipoSubmit}
        />
      )}

      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Panel Estudiante</h1>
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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="materias">Materias</TabsTrigger>
            <TabsTrigger value="practicas">Guias</TabsTrigger>
            <TabsTrigger value="perfil">Perfil</TabsTrigger>
            <TabsTrigger value="reportar">Reportar Problema</TabsTrigger>
          </TabsList>

          {/* Resumen */}
          <TabsContent value="overview" className="space-y-6">
            {/* ... igual a tu código anterior ... */}
          </TabsContent>

          {/* Materias */}
          <TabsContent value="materias" className="space-y-6">
            {/* ... igual a tu código anterior ... */}
          </TabsContent>

          {/* Guias */}
          <TabsContent value="practicas" className="space-y-6">
            {/* ... igual a tu código anterior ... */}
          </TabsContent>

          {/* Perfil */}
          <TabsContent value="perfil" className="space-y-6">
            {/* ... igual a tu código anterior ... */}
          </TabsContent>

          {/* Reportar Problema */}
          <TabsContent value="reportar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Reportar Problema</CardTitle>
                <CardDescription>Envía un reporte de problema al docente</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={() => setShowReportModal(true)}>
                  Reportar Problema
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
