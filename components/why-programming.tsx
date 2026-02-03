"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Brain, Lightbulb, Briefcase, Gamepad2, TrendingUp, Users } from "lucide-react"

const reasons = [
  {
    icon: Brain,
    title: "Pensamiento Lógico",
    description: "Desarrolla habilidades de análisis y resolución de problemas que aplicará en todas las áreas de su vida.",
  },
  {
    icon: Lightbulb,
    title: "Creatividad",
    description: "Fomenta la imaginación al crear proyectos desde cero, convirtiendo ideas en realidad.",
  },
  {
    icon: Briefcase,
    title: "Futuro Laboral",
    description: "La programación es una de las habilidades más demandadas. Prepáralo para los trabajos del mañana.",
  },
  {
    icon: Gamepad2,
    title: "Aprender Jugando",
    description: "No más consumo pasivo. Tu hijo creará sus propios juegos y aplicaciones mientras se divierte.",
  },
  {
    icon: TrendingUp,
    title: "Resolución de Problemas",
    description: "Aprenderá a descomponer problemas complejos en pasos simples y encontrar soluciones efectivas.",
  },
  {
    icon: Users,
    title: "Trabajo en Equipo",
    description: "Desarrollará habilidades de colaboración trabajando en proyectos grupales.",
  },
]

export function WhyProgramming() {
  return (
    <section id="porque" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-secondary/10 text-secondary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Para Padres
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            ¿Por qué aprender programación desde niños?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            La programación no es solo para futuros ingenieros. Es una herramienta fundamental para desarrollar
            habilidades que tu hijo usará toda su vida.
          </p>
        </div>

        {/* Problem Statement */}
        <div className="bg-secondary/10 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center">
                <Gamepad2 className="w-10 h-10 text-secondary" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-foreground mb-2">
                ¿Zombies Tecnológicos?
              </h3>
              <p className="text-muted-foreground">
                Hoy en día, un niño promedio pasa <strong className="text-foreground">4-6 horas diarias</strong> frente a pantallas:
                videojuegos pasivos, videos infinitos y redes sociales. La pregunta es:{" "}
                <span className="text-secondary font-semibold">
                  ¿Tu hijo está usando la tecnología... o la tecnología lo está usando a él?
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <Card key={index} className="border-2 border-transparent hover:border-primary/30 transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <reason.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
