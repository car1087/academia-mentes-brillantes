"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Rocket, Puzzle, Globe, Zap, Trophy, Check } from "lucide-react"

const levels = [
  {
    id: "nivel0",
    icon: Rocket,
    title: "Fase 0: El Despegue",
    subtitle: "1 semana",
    color: "bg-muted",
    borderColor: "border-muted-foreground/30",
    description: "Configuración y primeras victorias",
    weeks: [
      {
        title: "Semana 1: El Setup del Hacker",
        content: "Instalación de VS Code y Chrome. Configuración de temas. Creación de cuentas en Scratch y GitHub.",
        project: "Escribe tu nombre en código binario",
      },
    ],
  },
  {
    id: "nivel1",
    icon: Puzzle,
    title: "Nivel 1: Lógica Pura (Scratch)",
    subtitle: "4 semanas",
    color: "bg-primary/20",
    borderColor: "border-primary",
    description: "Pensamiento computacional sin escribir código",
    weeks: [
      {
        title: "Semana 2: El Director de Cine",
        content: "Concepto de Algoritmo. Bloques de movimiento y apariencia.",
        project: "Crear una animación de un personaje contando un chiste",
      },
      {
        title: "Semana 3: Bucles y Coordenadas",
        content: "El plano cartesiano (X, Y) y bucles.",
        project: "El Laberinto - Mover un personaje con flechas",
      },
      {
        title: "Semana 4: Decisiones",
        content: "Si... entonces... (If/Else). Sensores.",
        project: "Inicio del juego Pong o Atrapa la Manzana",
      },
      {
        title: "Semana 5: Variables y Puntuación",
        content: "¿Qué es una Variable? Vidas, Puntos.",
        project: "Terminar el juego con marcador y Game Over",
      },
    ],
  },
  {
    id: "nivel2",
    icon: Globe,
    title: "Nivel 2: La Web Visual (HTML & CSS)",
    subtitle: "6 semanas",
    color: "bg-secondary/20",
    borderColor: "border-secondary",
    description: "Crear contenido real en Internet",
    weeks: [
      {
        title: "Semana 6: La Estructura",
        content: "Etiquetas básicas (h1, p, button). Estructura del árbol HTML.",
        project: "Invitación a tu fiesta de cumpleaños",
      },
      {
        title: "Semana 7: Multimedia e Hipervínculos",
        content: "Etiquetas img, enlaces y listas.",
        project: "Mi Top 5 de YouTubers/Juegos",
      },
      {
        title: "Semana 8: Introducción al Estilo",
        content: "CSS, Selectores básicos, Colores Hexadecimal.",
        project: "Pimp My Text - Darle estilo a la invitación",
      },
      {
        title: "Semana 9: El Modelo de Caja",
        content: "Margin, padding, bordes.",
        project: "Tarjetas de Presentación de personajes",
      },
      {
        title: "Semana 10: Diseño Flexible",
        content: "Flexbox básico. display: flex.",
        project: "Jugar Flexbox Froggy",
      },
      {
        title: "Semana 11: Proyecto Web Personal",
        content: "Planificación y construcción.",
        project: "Mi Sitio Web Personal o Fan Page",
      },
    ],
  },
  {
    id: "nivel3",
    icon: Zap,
    title: "Nivel 3: El Cerebro (JavaScript)",
    subtitle: "6 semanas",
    color: "bg-accent/20",
    borderColor: "border-accent",
    description: "Interactividad real",
    weeks: [
      {
        title: "Semana 12: La Caja Mágica",
        content: "Variables (let, const). Tipos de datos. La Consola.",
        project: "La Calculadora de Edad",
      },
      {
        title: "Semana 13: Funciones",
        content: "Estructura de una función. Inputs y Outputs.",
        project: "Funciones locas como crearSaludo()",
      },
      {
        title: "Semana 14: Lógica Booleana",
        content: "Comparaciones y operadores lógicos.",
        project: "El Portero de la Discoteca",
      },
      {
        title: "Semana 15: Conectando todo (DOM)",
        content: "document.querySelector.",
        project: "El Botón Mágico que cambia colores",
      },
      {
        title: "Semana 16: Eventos",
        content: "addEventListener. Clicks, teclas, mouseover.",
        project: "Contador de Likes",
      },
      {
        title: "Semana 17: Lógica de Videojuego",
        content: "Cambiar imágenes y textos dinámicamente.",
        project: "Piedra, Papel o Tijera",
      },
    ],
  },
  {
    id: "nivel4",
    icon: Trophy,
    title: "Nivel 4: Proyecto Final",
    subtitle: "3 semanas",
    color: "bg-gradient-to-r from-primary/20 to-accent/20",
    borderColor: "border-primary",
    description: "Integración y graduación",
    weeks: [
      {
        title: "Semana 18: Ideación y UI",
        content: "Elegir proyecto: Clicker Game, Quiz o Generador de Memes.",
        project: "Construir la estructura HTML y CSS",
      },
      {
        title: "Semana 19: Programación Lógica",
        content: "Conectar botones con JavaScript.",
        project: "Hacer que el proyecto funcione",
      },
      {
        title: "Semana 20: Demo Day",
        content: "Últimos retoques y Deploy.",
        project: "¡Presentación y Graduación!",
      },
    ],
  },
]

export function Curriculum() {
  const [openLevel, setOpenLevel] = useState<string | null>("nivel1")

  return (
    <section id="curriculum" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Programa de Estudios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            20 Semanas de Aventura
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un programa estructurado que lleva a tu hijo desde cero hasta crear proyectos reales.
            1 clase semanal de 2 horas.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border hidden sm:block" />

          <div className="space-y-6">
            {levels.map((level, index) => (
              <div key={level.id} className={`relative ${index % 2 === 0 ? "md:pr-[50%]" : "md:pl-[50%]"}`}>
                {/* Circle indicator */}
                <div className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full ${level.color} border-4 ${level.borderColor} -translate-x-1/2 hidden sm:block z-10`} />

                <Card className={`ml-8 sm:ml-0 border-2 ${openLevel === level.id ? level.borderColor : "border-border"} transition-all duration-300`}>
                  <CardHeader 
                    className="cursor-pointer"
                    onClick={() => setOpenLevel(openLevel === level.id ? null : level.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${level.color} rounded-xl flex items-center justify-center`}>
                          <level.icon className="w-6 h-6 text-foreground" />
                        </div>
                        <div>
                          <CardTitle className="text-lg sm:text-xl text-foreground">{level.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="hidden sm:inline-flex">
                          {level.subtitle}
                        </Badge>
                        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${openLevel === level.id ? "rotate-180" : ""}`} />
                      </div>
                    </div>
                  </CardHeader>

                  {openLevel === level.id && (
                    <CardContent className="pt-0">
                      <div className="space-y-4">
                        {level.weeks.map((week, weekIndex) => (
                          <div key={weekIndex} className="bg-muted/50 rounded-lg p-4">
                            <h4 className="font-semibold text-foreground mb-2">{week.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{week.content}</p>
                            <div className="flex items-center gap-2 text-sm">
                              <Check className="w-4 h-4 text-primary" />
                              <span className="text-primary font-medium">Proyecto:</span>
                              <span className="text-foreground">{week.project}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
