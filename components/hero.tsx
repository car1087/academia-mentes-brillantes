"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Rocket, Gamepad2, Brain, Code, Sparkles, Star, MapPin, Calendar } from "lucide-react"

interface HeroProps {
  onOpenTest: () => void
}

export function Hero({ onOpenTest }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-background via-background to-muted">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-bounce">
          <Gamepad2 className="h-12 w-12 text-primary/20" />
        </div>
        <div className="absolute top-40 right-20 animate-pulse">
          <Code className="h-16 w-16 text-secondary/20" />
        </div>
        <div className="absolute bottom-40 left-20 animate-pulse delay-300">
          <Brain className="h-14 w-14 text-accent/30" />
        </div>
        <div className="absolute bottom-20 right-10 animate-bounce delay-500">
          <Star className="h-10 w-10 text-primary/20" />
        </div>
        <div className="absolute top-1/3 left-1/4 animate-pulse delay-700">
          <Sparkles className="h-8 w-8 text-accent/20" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Rocket className="h-4 w-4" />
          Academia de Programación para Niños +11 Años
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
          De{" "}
          <span className="text-secondary">Consumidor</span>
          {" "}de Tecnología a{" "}
          <span className="text-primary">Creador de Mundos</span>
        </h1>

        {/* Classes Notice */}
        <p className="text-lg sm:text-xl text-muted-foreground font-medium mb-6">
          Clases presenciales: Sábados de 3:00 PM a 5:00 PM
        </p>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-4 text-pretty">
          ¿Tu hijo pasa horas en pantallas jugando o viendo videos?
          <br className="hidden sm:block" />
          Transformemos ese tiempo en <strong className="text-foreground">superpoderes del futuro</strong>.
        </p>

        {/* Kid-friendly message */}
        <p className="text-base sm:text-lg text-primary font-medium mb-4 font-mono">
          ¡Crea tus propios juegos, apps y sitios web!
        </p>


        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            onClick={onOpenTest}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Haz el Test Gratuito
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="text-lg px-8 py-6 rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            <a href="#curriculum">Ver Plan de Estudios</a>
          </Button>
        </div>

        {/* Hero Image */}
        <div className="mb-12 max-w-md mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20">
            <Image
              src="/images/kid-coding.jpg"
              alt="Niños aprendiendo a programar"
              width={400}
              height={300}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { number: "20", label: "Semanas de aprendizaje" },
            { number: "5", label: "Estudiantes por grupo" },
            { number: "100%", label: "Presencial" },
            { number: "+11", label: "Años de edad" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
