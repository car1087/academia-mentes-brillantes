"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Rocket, Brain, Users, Code, CheckCircle2, Sparkles, Target, Heart } from "lucide-react"

const reasons = [
  {
    icon: Users,
    title: "Grupos de Solo 5 Niños",
    description: "Atención 100% personalizada. Cada estudiante recibe el acompañamiento que necesita para avanzar a su ritmo.",
  },
  {
    icon: Rocket,
    title: "De Consumidor a Creador",
    description: "Tu hijo dejará de solo consumir tecnología y empezará a crear sus propios juegos, apps y páginas web.",
  },
  {
    icon: Brain,
    title: "Pensamiento Lógico",
    description: "Desarrollará habilidades de resolución de problemas y pensamiento computacional que le servirán para toda la vida.",
  },
  {
    icon: Code,
    title: "Proyectos Reales Cada Semana",
    description: "No es teoría aburrida. Cada sábado termina con algo tangible que puede mostrar a familia y amigos.",
  },
]

const promises = [
  "Ambiente seguro y contenido apropiado para niños",
  "Instructores pacientes y dedicados",
  "Metodología 100% práctica y divertida",
  "Comunicación directa con los padres",
  "Horario cómodo: sábados de 3 a 5 PM",
  "Ubicación accesible en Circasia, Quindío",
]

const whatTheyllCreate = [
  {
    level: "Nivel 1",
    title: "Juegos en Scratch",
    description: "Aventuras, laberintos y juegos interactivos",
    color: "bg-green-500/20 text-green-700",
  },
  {
    level: "Nivel 2",
    title: "Páginas Web",
    description: "Su portafolio personal con HTML y CSS",
    color: "bg-blue-500/20 text-blue-700",
  },
  {
    level: "Nivel 3",
    title: "Apps Interactivas",
    description: "Calculadoras, juegos y herramientas con JavaScript",
    color: "bg-purple-500/20 text-purple-700",
  },
  {
    level: "Nivel 4",
    title: "Proyecto Final",
    description: "Su propia creación publicada en internet",
    color: "bg-orange-500/20 text-orange-700",
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Por Qué Elegirnos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            La Mejor Inversión en su Futuro
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            No es solo aprender a programar. Es desarrollar habilidades que lo prepararán para el mundo del mañana.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {reasons.map((reason, index) => (
            <Card key={index} className="border-2 hover:border-primary/30 transition-all hover:shadow-lg group">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <reason.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{reason.title}</h3>
                    <p className="text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* What They'll Create */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 sm:p-12 mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-2">
            <Sparkles className="w-6 h-6 inline-block mr-2 text-primary" />
            Lo Que Tu Hijo Va a Crear
          </h3>
          <p className="text-center text-muted-foreground mb-8">
            Proyectos reales que podrá mostrar con orgullo
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whatTheyllCreate.map((item, index) => (
              <div key={index} className="bg-card rounded-2xl p-5 shadow-lg text-center">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${item.color}`}>
                  {item.level}
                </span>
                <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Promise */}
        <div className="bg-secondary text-secondary-foreground rounded-3xl p-8 sm:p-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-bold text-center">
              Nuestra Promesa
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {promises.map((promise, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                <span className="text-secondary-foreground">{promise}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-2 bg-secondary-foreground/10 px-6 py-3 rounded-full">
              <Target className="w-5 h-5 text-accent" />
              <span className="font-medium">Inscripciones Abiertas - Cupos Limitados</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
