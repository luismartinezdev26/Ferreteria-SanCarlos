"use client";

import { useState } from "react";
import { Send, User, Mail, Phone, MessageSquare } from "lucide-react";

export default function Contacto() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
            Escríbenos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-5">
            Contácta<span className="text-amber-400">nos</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Responderemos a la brevedad. También puedes llamar directamente.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="bg-gray-800 border border-green-500/30 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                ¡Mensaje enviado!
              </h3>
              <p className="text-gray-400 mb-6">
                Gracias por contactarnos. Te responderemos lo antes posible.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-amber-400 hover:text-amber-300 font-semibold transition-colors"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre completo
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      required
                      placeholder="Juan Pérez"
                      className="w-full bg-gray-900 border border-gray-600 focus:border-amber-500 text-white rounded-xl pl-11 pr-4 py-3 outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Teléfono
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="tel"
                      required
                      placeholder="(55) 1234-5678"
                      className="w-full bg-gray-900 border border-gray-600 focus:border-amber-500 text-white rounded-xl pl-11 pr-4 py-3 outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    required
                    placeholder="correo@ejemplo.com"
                    className="w-full bg-gray-900 border border-gray-600 focus:border-amber-500 text-white rounded-xl pl-11 pr-4 py-3 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Mensaje
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
                  <textarea
                    required
                    rows={4}
                    placeholder="¿En qué podemos ayudarte?"
                    className="w-full bg-gray-900 border border-gray-600 focus:border-amber-500 text-white rounded-xl pl-11 pr-4 py-3 outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-amber-500/20"
              >
                <Send className="w-5 h-5" />
                Enviar mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
