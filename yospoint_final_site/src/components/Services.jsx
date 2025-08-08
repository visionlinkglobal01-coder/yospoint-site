import React from "react";

export default function Services({ lang }) {
  const t = {
    es: {
      title: "Nuestros Servicios",
      list: [
        { name: "Exportación de Electrónicos", desc: "Dispositivos y componentes de última tecnología." },
        { name: "Maquinaria y Herramientas", desc: "Equipos industriales para múltiples sectores." },
        { name: "Asesoría Comercial", desc: "Búsqueda de productos y gestión logística." },
      ],
    },
    en: {
      title: "Our Services",
      list: [
        { name: "Electronics Export", desc: "Latest technology devices and components." },
        { name: "Machinery and Tools", desc: "Industrial equipment for multiple sectors." },
        { name: "Trade Consulting", desc: "Product sourcing and logistics management." },
      ],
    },
  };

  return (
    <section id="services" className="py-16 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-8">{t[lang].title}</h2>
      <div className="grid md:grid-cols-3 gap-8 px-6">
        {t[lang].list.map((item, idx) => (
          <div key={idx} className="bg-white shadow-lg p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
