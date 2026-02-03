"use client"

import { Shield, Users, BookOpen, TrendingUp, CheckCircle2 } from "lucide-react"

const trustPoints = [
  {
    icon: Shield,
    title: "Ambiente Seguro",
    description: "Plataformas seguras y contenido apropiado para la edad de tu hijo.",
  },
  {
    icon: Users,
    title: "Grupos de 5 Estudiantes",
    description: "Máximo 5 niños por grupo para atención 100% personalizada.",
  },
  {
    icon: BookOpen,
    title: "Instructores Capacitados",
    description: "Profesionales con experiencia en educación y tecnología.",
  },
  {
    icon: TrendingUp,
    title: "Proyectos Semanales",
    description: "Cada semana tu hijo termina con algo tangible que puede mostrarte.",
  },
]

const guarantees = [
  "Contenido 100% apropiado para niños",
  "Sin publicidad ni distracciones",
  "Comunicación directa con el instructor",
  "Grupos pequeños (máx. 5 niños)",
  "Proyectos que pueden mostrar",
  "Clases presenciales cada sábado",
]

export function TrustSection() {
  return (
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-secondary-foreground/10 text-secondary-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
            Para Padres
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Tu Tranquilidad es Nuestra Prioridad
          </h2>
          <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto text-pretty">
            Entendemos que confías en nosotros el tiempo y educación de tu hijo.
            Nos tomamos esa responsabilidad muy en serio.
          </p>
        </div>

        {/* Trust Points Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustPoints.map((point, index) => (
            <div key={index} className="bg-secondary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-14 h-14 bg-secondary-foreground/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <point.icon className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">{point.title}</h3>
              <p className="text-secondary-foreground/80 text-sm">{point.description}</p>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="bg-secondary-foreground/10 backdrop-blur-sm rounded-3xl p-8 sm:p-12">
          <h3 className="text-2xl font-bold text-center mb-8">
            Nuestra Promesa
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                <span className="text-secondary-foreground">{guarantee}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
