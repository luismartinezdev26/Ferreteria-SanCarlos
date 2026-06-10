"use client";

import { ArrowDown, Truck, Shield, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-[2px]" />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          <span className="text-amber-400 text-sm font-medium">
            Tu ferretería de confianza desde 2016
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
          Todo lo que necesitas{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
            para construir
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Herramientas, materiales y asesoría experta. Encuentra todo para tu
          proyecto en un solo lugar con los mejores precios del mercado.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contacto"
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg shadow-amber-500/25"
          >
            Contáctanos
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 border border-gray-400/30 hover:border-amber-500 text-gray-200 hover:text-amber-400 font-semibold px-8 py-4 rounded-xl transition-all bg-white/5 backdrop-blur-sm"
          >
            Ver servicios
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            {
              icon: Truck,
              title: "Envío gratis",
              desc: "Sin importar el valor de tu compra",
            },
            {
              icon: Shield,
              title: "Garantía total",
              desc: "Todos nuestros productos",
            },
            {
              icon: Clock,
              title: "Entrega rápida",
              desc: "Mismo día en tu zona",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4"
            >
              <div className="bg-amber-500/20 p-2 rounded-lg">
                <item.icon className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold text-sm">{item.title}</p>
                <p className="text-gray-400 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#servicios" className="text-gray-400 hover:text-amber-400 transition-colors">
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
}
