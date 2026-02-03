"use client"

import { Button } from "@/components/ui/button"
import { Rocket, Gamepad2, Globe, Star, Wand2, Sparkles } from "lucide-react"

interface BenefitsKidsProps {
  onOpenTest: () => void
}

const benefits = [
  {
    icon: Gamepad2,
    title: "¡Crea tus Propios Juegos!",
    description: "Diseña y programa videojuegos como los que te gustan jugar. ¡Serás el creador!",
    color: "bg-primary",
  },
  {
    icon: Globe,
    title: "Tu Página Web",
    description: "Construye sitios web increíbles para mostrar lo que te gusta. ¡Compártelo con el mundo!",
    color: "bg-secondary",
  },
  {
    icon: Wand2,
    title: "Superpoderes Digitales",
    description: "Aprende a hacer que las computadoras hagan lo que tú quieras. ¡Es como magia!",
    color: "bg-accent",
  },
  {
    icon: Rocket,
    title: "Proyectos Épicos",
    description: "Desde animaciones hasta apps. Cada semana crearás algo nuevo y genial.",
    color: "bg-primary",
  },
]

export function BenefitsKids({ onOpenTest }: BenefitsKidsProps) {
  return (
    <section id="beneficios" className="py-20 bg-gradient-to-b from-secondary/5 to-background relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute inset-0 pointer-events-none">
        <Star className="absolute top-10 left-10 w-6 h-6 text-accent/30 animate-pulse" />
        <Star className="absolute top-20 right-20 w-8 h-8 text-primary/20 animate-pulse delay-300" />
        <Star className="absolute bottom-20 left-1/4 w-5 h-5 text-secondary/30 animate-pulse delay-500" />
        <Sparkles className="absolute bottom-40 right-10 w-10 h-10 text-accent/20 animate-bounce" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Para Niños
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 font-mono text-balance">
            ¡Descubre tu Poder de Crear!
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-mono">
            ¿Te imaginas hacer tus propios juegos? ¿O crear una página web súper cool?
            <br />
            <span className="text-primary font-bold">¡Aquí aprenderás cómo!</span>
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-primary/30"
            >
              <div className={`w-16 h-16 ${benefit.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <benefit.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 font-mono">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Fun CTA for Kids */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-foreground px-4 py-2 rounded-full text-sm font-bold mb-4 font-mono">
            <Rocket className="w-5 h-5 text-accent" />
            ¡MISIÓN ESPECIAL!
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 font-mono">
            ¿Listo para convertirte en un{" "}
            <span className="text-primary">Creador Digital</span>?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Haz el test con tus papás y descubre si tienes lo que se necesita para ser un programador.
          </p>
          <Button
            size="lg"
            onClick={onOpenTest}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 font-mono"
          >
            <Star className="mr-2 h-5 w-5" />
            ¡Quiero Empezar!
          </Button>
        </div>
      </div>
    </section>
  )
}
