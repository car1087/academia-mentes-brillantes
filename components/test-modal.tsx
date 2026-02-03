"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { X, Rocket, ChevronRight, ChevronLeft, CheckCircle2, Sparkles, Gamepad2, Code, Brain } from "lucide-react"

interface TestModalProps {
  isOpen: boolean
  onClose: () => void
}

const testQuestions = [
  {
    id: "minecraft",
    question: "¿A tu hijo le gusta Minecraft o Roblox?",
    icon: Gamepad2,
  },
  {
    id: "curious",
    question: "¿Es curioso y desarma cosas para ver cómo funcionan?",
    icon: Brain,
  },
  {
    id: "logic",
    question: "¿Quieres que desarrolle lógica matemática?",
    icon: Code,
  },
  {
    id: "future",
    question: "¿Te preocupa su futuro digital?",
    icon: Rocket,
  },
]

export function TestModal({ isOpen, onClose }: TestModalProps) {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    childName: "",
    childAge: "",
    parentName: "",
    whatsapp: "",
    experience: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const totalSteps = 3

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    const yesCount = countYesAnswers()
    const experienceText = {
      none: "Sin experiencia (principiante total)",
      scratch: "Ha usado Scratch o similar",
      code: "Ha escrito algo de código",
    }[formData.experience] || "No especificado"

    const testResults = testQuestions
      .map((q) => `- ${q.question}: ${answers[q.id] === "yes" ? "Sí" : "No"}`)
      .join("\n")

    const data = {
      testResults,
      yesCount,
      totalQuestions: testQuestions.length,
      childName: formData.childName,
      childAge: formData.childAge,
      experience: experienceText,
      parentName: formData.parentName,
      whatsapp: formData.whatsapp,
    }

    try {
      const response = await fetch("/api/send-telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        const body = await response.json().catch(() => null)
        console.error("Server error:", body)
        const msg = body?.error || body?.telegramError?.description || "Error al enviar el formulario. Revisa la consola del servidor."
        alert(msg)
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Error al enviar el formulario. Por favor intenta de nuevo. Revisa la consola del servidor.")
    }
  }

  const handleClose = () => {
    // Reset form on close
    setStep(1)
    setAnswers({})
    setFormData({
      childName: "",
      childAge: "",
      parentName: "",
      whatsapp: "",
      experience: "",
    })
    setIsSubmitted(false)
    onClose()
  }

  const countYesAnswers = () => {
    return Object.values(answers).filter((a) => a === "yes").length
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative bg-card rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors z-10"
          aria-label="Cerrar"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            /* Success State */
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                ¡Gracias por tu interés!
              </h2>
              <p className="text-muted-foreground mb-6">
                Nuestro equipo se pondrá en contacto contigo por WhatsApp en las próximas 24 horas para resolver tus dudas y guiarte en el proceso de inscripción.
              </p>
              {countYesAnswers() >= 2 && (
                <div className="bg-primary/10 rounded-2xl p-6 mb-6">
                  <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-primary font-bold text-lg">
                    ¡Tu hijo tiene potencial de coder!
                  </p>
                  <p className="text-muted-foreground text-sm mt-2">
                    Basado en tus respuestas, tu hijo tiene las características de un futuro programador.
                  </p>
                </div>
              )}
              <Button onClick={handleClose} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Cerrar
              </Button>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Paso {step} de {totalSteps}
                  </span>
                  <span className="text-sm font-medium text-primary">
                    {Math.round((step / totalSteps) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${(step / totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Test Questions */}
              {step === 1 && (
                <div>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Test para Padres
                    </h2>
                    <p className="text-muted-foreground">
                      Responde estas preguntas rápidas
                    </p>
                  </div>

                  <div className="space-y-4">
                    {testQuestions.map((q) => (
                      <div key={q.id} className="bg-muted rounded-xl p-4">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <q.icon className="w-5 h-5 text-primary" />
                          </div>
                          <p className="text-foreground font-medium">{q.question}</p>
                        </div>
                        <RadioGroup
                          value={answers[q.id] || ""}
                          onValueChange={(value) => handleAnswerChange(q.id, value)}
                          className="flex gap-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id={`${q.id}-yes`} />
                            <Label htmlFor={`${q.id}-yes`} className="cursor-pointer">Sí</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id={`${q.id}-no`} />
                            <Label htmlFor={`${q.id}-no`} className="cursor-pointer">No</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    ))}
                  </div>

                  {countYesAnswers() >= 2 && (
                    <div className="mt-4 bg-primary/10 rounded-xl p-4 text-center">
                      <p className="text-primary font-bold">
                        ¡{countYesAnswers()} de {testQuestions.length} respuestas positivas!
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ¡Tu hijo tiene potencial para ser un coder!
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Child Info */}
              {step === 2 && (
                <div>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Datos del Niño
                    </h2>
                    <p className="text-muted-foreground">
                      Cuéntanos sobre tu hijo
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="childName" className="text-foreground">
                        Nombre del niño
                      </Label>
                      <Input
                        id="childName"
                        value={formData.childName}
                        onChange={(e) => handleInputChange("childName", e.target.value)}
                        placeholder="Ej: Santiago"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="childAge" className="text-foreground">
                        Edad
                      </Label>
                      <Input
                        id="childAge"
                        type="number"
                        min="8"
                        max="18"
                        value={formData.childAge}
                        onChange={(e) => handleInputChange("childAge", e.target.value)}
                        placeholder="Ej: 12"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label className="text-foreground mb-3 block">
                        Experiencia previa en programación
                      </Label>
                      <RadioGroup
                        value={formData.experience}
                        onValueChange={(value) => handleInputChange("experience", value)}
                        className="space-y-2"
                      >
                        <div className="flex items-center space-x-2 bg-muted rounded-lg p-3">
                          <RadioGroupItem value="none" id="exp-none" />
                          <Label htmlFor="exp-none" className="cursor-pointer flex-1">
                            Sin experiencia (principiante total)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 bg-muted rounded-lg p-3">
                          <RadioGroupItem value="scratch" id="exp-scratch" />
                          <Label htmlFor="exp-scratch" className="cursor-pointer flex-1">
                            Ha usado Scratch o similar
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 bg-muted rounded-lg p-3">
                          <RadioGroupItem value="code" id="exp-code" />
                          <Label htmlFor="exp-code" className="cursor-pointer flex-1">
                            Ha escrito algo de código
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Parent Info */}
              {step === 3 && (
                <div>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Datos de Contacto
                    </h2>
                    <p className="text-muted-foreground">
                      Para enviarte toda la información
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="parentName" className="text-foreground">
                        Nombre del padre o acudiente
                      </Label>
                      <Input
                        id="parentName"
                        value={formData.parentName}
                        onChange={(e) => handleInputChange("parentName", e.target.value)}
                        placeholder="Ej: María González"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="whatsapp" className="text-foreground">
                        Número de WhatsApp
                      </Label>
                      <Input
                        id="whatsapp"
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => handleInputChange("whatsapp", e.target.value)}
                        placeholder="Ej: 300 123 4567"
                        className="mt-1"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Te contactaremos por aquí para resolver tus dudas
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 bg-muted rounded-xl p-4">
                    <p className="text-sm text-muted-foreground">
                      Al enviar este formulario, aceptas que nuestro equipo te contacte por WhatsApp para brindarte información sobre el programa.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8">
                {step > 1 ? (
                  <Button
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                  </Button>
                ) : (
                  <div />
                )}

                {step < totalSteps ? (
                  <Button
                    onClick={() => setStep(step + 1)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
                    disabled={
                      (step === 1 && Object.keys(answers).length < testQuestions.length) ||
                      (step === 2 && (!formData.childName || !formData.childAge || !formData.experience))
                    }
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
                    disabled={!formData.parentName || !formData.whatsapp}
                  >
                    <Rocket className="w-4 h-4" />
                    Enviar
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
