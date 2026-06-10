"use client";

import {
  Wrench,
  Zap,
  Paintbrush,
  Droplets,
  Hammer,
  Fence,
} from "lucide-react";

const categorias = [
  {
    icon: Wrench,
    title: "Herramientas",
    description:
      "Manuales, eléctricas y de precisión para cada proyecto.",
    image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&q=80",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    hoverBorder: "hover:border-amber-500/50",
  },
  {
    icon: Zap,
    title: "Electricidad",
    description:
      "Cables, interruptores, luminarias y todo para tu instalación.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    color: "from-yellow-400 to-yellow-600",
    bgColor: "bg-yellow-400/10",
    borderColor: "border-yellow-400/20",
    hoverBorder: "hover:border-yellow-400/50",
  },
  {
    icon: Paintbrush,
    title: "Pintura",
    description:
      "Pinturas, brochas, rodillos y accesorios de las mejores marcas.",
    image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80",
    color: "from-blue-400 to-blue-600",
    bgColor: "bg-blue-400/10",
    borderColor: "border-blue-400/20",
    hoverBorder: "hover:border-blue-400/50",
  },
  {
    icon: Droplets,
    title: "Plomería",
    description:
      "Tuberías, conexiones, grifería y accesorios hidráulicos.",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&q=80",
    color: "from-cyan-400 to-cyan-600",
    bgColor: "bg-cyan-400/10",
    borderColor: "border-cyan-400/20",
    hoverBorder: "hover:border-cyan-400/50",
  },
  {
    icon: Hammer,
    title: "Construcción",
    description:
      "Cemento, varillas, bloques y materiales estructurales.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    color: "from-gray-400 to-gray-600",
    bgColor: "bg-gray-400/10",
    borderColor: "border-gray-400/20",
    hoverBorder: "hover:border-gray-400/50",
  },
  {
    icon: Fence,
    title: "Jardín y Exterior",
    description:
      "Regaderas, mangueras, cercas y todo para tu jardín.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
    color: "from-green-400 to-green-600",
    bgColor: "bg-green-400/10",
    borderColor: "border-green-400/20",
    hoverBorder: "hover:border-green-400/50",
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
            Nuestras categorías
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-5">
            Encuentra todo lo que{" "}
            <span className="text-amber-400">necesitas</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Contamos con amplia variedad de productos y marcas para cubrir cada
            una de tus necesidades.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categorias.map((cat) => (
            <div
              key={cat.title}
              className={`group relative ${cat.bgColor} border ${cat.borderColor} ${cat.hoverBorder} rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                <div
                  className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg`}
                >
                  <cat.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{cat.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
