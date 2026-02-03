"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Wrench, Monitor, Rocket, HeartHandshake, Gamepad2, Clock, BookOpen, Zap } from "lucide-react"

const methodPoints = [
  {
    icon: Wrench,
    title: "100% Práctico",
    description: "Nada de teoría aburrida. Creamos juegos y proyectos desde el Día 1.",
  },
  {
    icon: Gamepad2,
    title: "Gamificado",
    description: "Aprender programación es como un videojuego: niveles, logros y recompensas.",
  },
  {
    icon: Monitor,
    title: "Proyectos Reales",
    description: "Cada semana terminan con algo tangible que pueden mostrar a familia y amigos.",
  },
  {
    icon: HeartHandshake,
    title: "Acompañamiento Constante",
    description: "Instructores dedicados que guían a cada estudiante según su ritmo.",
  },
]

const classStructure = [
  {
    time: "0-15 min",
    title: "Icebreaker",
    description: "Repaso rápido con Kahoot o preguntas divertidas",
    icon: Zap,
  },
  {
    time: "15-60 min",
    title: "Hora 1: Concepto Nuevo",
    description: "Introducción interactiva con ejemplos en vivo",
    icon: BookOpen,
  },
  {
    time: "60-70 min",
    title: "Break",
    description: "Descanso cerebral necesario",
    icon: Clock,
  },
  {
    time: "70-120 min",
    title: "Hora 2: Manos a la Obra",
    description: "Tiempo 100% práctico de reto o proyecto",
    icon: Rocket,
  },
]

export function Methodology() {
  return (
    <section id="metodologia" className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-accent/20 text-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
            Cómo Enseñamos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Nuestra Metodología
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Aprender haciendo. Sin clases aburridas. Solo diversión y creación.
          </p>
        </div>

        {/* Method Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {methodPoints.map((point, index) => (
            <Card key={index} className="text-center border-2 hover:border-primary/30 transition-all hover:shadow-lg group">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <point.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{point.title}</h3>
                <p className="text-muted-foreground text-sm">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Class Structure */}
        <div className="bg-card rounded-3xl p-8 sm:p-12 shadow-lg">
          <h3 className="text-2xl font-bold text-foreground text-center mb-4">
            Estructura de Cada Clase (2 Horas)
          </h3>
          <p className="text-center text-muted-foreground mb-8">
            Todos los sábados de 3:00 PM a 5:00 PM - Presencial en Circasia, Quindío
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {classStructure.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-muted rounded-xl p-5 h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm font-bold text-primary">{item.time}</span>
                  </div>
                  <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {index < classStructure.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-4 text-primary">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
