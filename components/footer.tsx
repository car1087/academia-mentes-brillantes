"use client"

import { Code2, Sparkles, Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <Code2 className="h-8 w-8 text-primary" />
                <Sparkles className="h-4 w-4 text-accent absolute -top-1 -right-1" />
              </div>
              <span className="text-xl font-bold">
                TECNO<span className="text-primary">MENTES</span>
              </span>
            </div>
            <p className="text-background/70 mb-4">
              Academia de Programación para Niños. Transformando consumidores de tecnología en creadores del futuro.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#porque" className="text-background/70 hover:text-primary transition-colors">
                  ¿Por qué programar?
                </a>
              </li>
              <li>
                <a href="#beneficios" className="text-background/70 hover:text-primary transition-colors">
                  Beneficios
                </a>
              </li>
              <li>
                <a href="#curriculum" className="text-background/70 hover:text-primary transition-colors">
                  Plan de Estudios
                </a>
              </li>
              <li>
                <a href="#metodologia" className="text-background/70 hover:text-primary transition-colors">
                  Metodología
                </a>
              </li>
              <li>
                <a href="#testimonios" className="text-background/70 hover:text-primary transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#faq" className="text-background/70 hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Program */}
          <div>
            <h3 className="font-bold text-lg mb-4">Programa</h3>
            <ul className="space-y-3">
              <li className="text-background/70">
                <span className="text-primary">Nivel 1:</span> Scratch (Lógica)
              </li>
              <li className="text-background/70">
                <span className="text-primary">Nivel 2:</span> HTML & CSS (Web)
              </li>
              <li className="text-background/70">
                <span className="text-primary">Nivel 3:</span> JavaScript (Interactividad)
              </li>
              <li className="text-background/70">
                <span className="text-primary">Nivel 4:</span> Proyecto Final
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+573113317247" className="flex items-center gap-2 text-background/70 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5" />
                  +57 311 331 7247
                </a>
              </li>
              <li>
                <a href="mailto:info@tecnomentes.com" className="flex items-center gap-2 text-background/70 hover:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                  info@tecnomentes.com
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-background/70">
                  <MapPin className="w-5 h-5 flex-shrink-0" />
                  <span>Circasia, Quindío - Conjunto Cantabria</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} TecnoMentes. Todos los derechos reservados.
          </p>
          <p className="text-background/30 text-xs mt-2">
            ¡Diviértete Aprendiendo a Programar!
          </p>
        </div>
      </div>
    </footer>
  )
}
