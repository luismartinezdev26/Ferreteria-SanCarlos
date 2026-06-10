"use client";

import { Wrench, Globe, Share2, Mail } from "lucide-react";

const links = {
  servicios: [
    { label: "Herramientas", href: "#servicios" },
    { label: "Electricidad", href: "#servicios" },
    { label: "Pintura", href: "#servicios" },
    { label: "Plomería", href: "#servicios" },
    { label: "Construcción", href: "#servicios" },
  ],
  empresa: [
    { label: "Sobre nosotros", href: "#nosotros" },
    { label: "Productos", href: "#productos" },
    { label: "Ofertas", href: "#ofertas" },
    { label: "Contacto", href: "#contacto" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <a href="#inicio" className="flex items-center gap-2 mb-5">
              <div className="bg-amber-500 p-1.5 rounded-lg">
                <Wrench className="w-5 h-5 text-gray-900" />
              </div>
              <span className="text-white font-bold text-lg">
                Ferretería <span className="text-amber-400">Central</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Tu ferretería de confianza con más de 28 años sirviendo a la
              comunidad con calidad y buen precio.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-gray-800 hover:bg-amber-500/20 border border-gray-700 hover:border-amber-500/50 p-2.5 rounded-lg transition-all"
              >
                <Globe className="w-5 h-5 text-gray-400 hover:text-amber-400" />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-amber-500/20 border border-gray-700 hover:border-amber-500/50 p-2.5 rounded-lg transition-all"
              >
                <Share2 className="w-5 h-5 text-gray-400 hover:text-amber-400" />
              </a>
              <a
                href="mailto:contacto@ferreteriacentral.com"
                className="bg-gray-800 hover:bg-amber-500/20 border border-gray-700 hover:border-amber-500/50 p-2.5 rounded-lg transition-all"
              >
                <Mail className="w-5 h-5 text-gray-400 hover:text-amber-400" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Servicios</h4>
            <ul className="space-y-2.5">
              {links.servicios.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Empresa</h4>
            <ul className="space-y-2.5">
              {links.empresa.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contacto</h4>
            <ul className="space-y-2.5 text-gray-400 text-sm">
              <li>Av. Revolución #1234, Col. Centro</li>
              <li>Ciudad de México, CP 06000</li>
              <li className="pt-2">(55) 1234-5678</li>
              <li>contacto@ferreteriacentral.com</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Ferretería Central. Todos los derechos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            Hecho con dedicación para nuestra comunidad
          </p>
        </div>
      </div>
    </footer>
  );
}
