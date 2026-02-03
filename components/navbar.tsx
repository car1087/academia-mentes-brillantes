"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Code2, Sparkles } from "lucide-react"

interface NavbarProps {
  onOpenTest: () => void
}

export function Navbar({ onOpenTest }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "#porque", label: "¿Por qué programar?" },
    { href: "#beneficios", label: "Beneficios" },
    { href: "#curriculum", label: "Plan de Estudios" },
    { href: "#metodologia", label: "Metodología" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#faq", label: "FAQ" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="relative">
              <Code2 className="h-8 w-8 text-primary" />
              <Sparkles className="h-4 w-4 text-accent absolute -top-1 -right-1" />
            </div>
            <span className="text-xl font-bold text-foreground">
              TECNO<span className="text-primary">MENTES</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button onClick={onOpenTest} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Haz el Test Gratis
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors px-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button 
                onClick={() => {
                  onOpenTest()
                  setIsOpen(false)
                }} 
                className="bg-primary hover:bg-primary/90 text-primary-foreground mt-2"
              >
                Haz el Test Gratis
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
