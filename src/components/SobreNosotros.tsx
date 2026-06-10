"use client";

import { Target, Users, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Target, value: "10+", label: "Años de experiencia" },
  { icon: Users, value: "2,500+", label: "Clientes satisfechos" },
  { icon: Award, value: "30+", label: "Marcas aliadas" },
  { icon: TrendingUp, value: "3,000+", label: "Productos disponibles" },
];

export default function SobreNosotros() {
  return (
    <section id="nosotros" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
              Sobre nosotros
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Tu aliado en{" "}
              <span className="text-amber-400">cada proyecto</span>
            </h2>
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                Desde 2016, <strong className="text-white">Ferretería Central</strong>{" "}
                ha sido el punto de encuentro para profesionales y aficionados
                que buscan calidad, variedad y precio justo.
              </p>
              <p>
                Nuestro equipo de expertos está siempre listo para asesorarte y
                ayudarte a encontrar exactamente lo que necesitas, sin importar
                la magnitud de tu proyecto.
              </p>
              <p>
                Trabajamos directamente con las mejores marcas nacionales e
                internacionales para garantizarte productos confiables con
                garantía total.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/5215551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-6 py-3 rounded-xl transition-all hover:scale-105"
              >
                Contáctanos
              </a>
              <a
                href="#servicios"
                className="border border-gray-600 hover:border-amber-500 text-gray-300 hover:text-amber-400 font-semibold px-6 py-3 rounded-xl transition-all"
              >
                Ver servicios
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden border border-gray-700">
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80"
                alt="Interior de ferretería con estantes de herramientas"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-center shadow-xl"
                >
                  <stat.icon className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                  <p className="text-xl font-extrabold text-white">{stat.value}</p>
                  <p className="text-gray-400 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
