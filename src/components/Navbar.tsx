"use client";

import { useState } from "react";
import { Menu, X, Wrench } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="bg-amber-500 p-1.5 rounded-lg group-hover:bg-amber-400 transition-colors">
              <Wrench className="w-5 h-5 text-gray-900" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Ferretería <span className="text-amber-400">Central</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-gray-300 hover:text-amber-400 transition-colors rounded-md hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5215551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              WhatsApp
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-300 hover:text-white p-2"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-gray-300 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="px-6 pt-2">
            <a
              href="https://wa.me/5215551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-green-600 hover:bg-green-500 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
