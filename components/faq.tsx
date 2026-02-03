"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Desde qué edad pueden empezar?",
    answer: "Nuestro programa está diseñado para niños desde los 11 años. A esta edad ya tienen la capacidad cognitiva para entender conceptos de lógica y programación de manera divertida.",
  },
  {
    question: "¿Necesitan experiencia previa en programación?",
    answer: "¡No! Nuestro programa está diseñado para principiantes absolutos. Empezamos desde cero con Scratch, que es una herramienta visual, antes de pasar a código escrito.",
  },
  {
    question: "¿Qué equipos se requieren?",
    answer: "Solo necesitan una computadora (PC o Mac) con conexión a internet y un navegador web actualizado (Chrome recomendado). No se requiere software especial costoso.",
  },
  {
    question: "¿Cuándo y dónde son las clases?",
    answer: "Las clases son todos los sábados de 3:00 PM a 5:00 PM de manera presencial en Circasia, Quindío (Conjunto Cantabria). Por el momento no ofrecemos clases online, pero próximamente las tendremos disponibles.",
  },
  {
    question: "¿Cómo es el proceso de inscripción?",
    answer: "Es muy sencillo: 1) Completa el test gratuito, 2) Nuestro equipo te contactará por WhatsApp, 3) Resolvemos tus dudas y confirmamos el cupo, 4) ¡Tu hijo comienza su aventura!",
  },
  {
    question: "¿Cuánto dura el programa completo?",
    answer: "El programa completo dura 20 semanas (aproximadamente 5 meses). Hay 1 clase semanal de 2 horas cada sábado. Al finalizar, tu hijo habrá creado múltiples proyectos y tendrá bases sólidas en programación.",
  },
  {
    question: "¿Cuántos estudiantes hay por clase?",
    answer: "Máximo 5 estudiantes por grupo. Mantenemos grupos pequeños para garantizar atención personalizada y que cada niño reciba el acompañamiento que necesita.",
  },
  {
    question: "¿Qué pasa si mi hijo falta a una clase?",
    answer: "Entendemos que pueden surgir imprevistos. Ofrecemos material de repaso para que tu hijo pueda ponerse al día antes de la siguiente clase.",
  },
  {
    question: "¿Es seguro el contenido para niños?",
    answer: "Absolutamente. Todo el contenido está diseñado y revisado para ser apropiado para niños. Las plataformas que usamos (Scratch, VS Code, GitHub) son seguras y educativas.",
  },
  {
    question: "¿Qué aprenderán exactamente?",
    answer: "Empezarán con Scratch (lógica visual), luego HTML y CSS (crear páginas web), y finalmente JavaScript (interactividad). Todo culmina en un proyecto final que pueden publicar en internet.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            ¿Tienes Dudas?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Aquí respondemos las preguntas más comunes de los padres.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-xl border-2 border-border px-6 data-[state=open]:border-primary/30"
            >
              <AccordionTrigger className="text-left text-foreground font-semibold hover:text-primary py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
