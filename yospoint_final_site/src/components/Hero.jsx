import React from "react";

export default function Hero({ lang }) {
  const t = {
    es: {
      title: "Exportaciones confiables para América Latina",
      desc: "Productos de alta calidad con envíos rápidos y seguros a toda la región.",
      btn: "Solicitar cotización",
    },
    en: {
      title: "Reliable Exports for Latin America",
      desc: "High-quality products with fast and secure shipping across the region.",
      btn: "Request a Quote",
    },
  };

  return (
    <section className="h-[70vh] bg-blue-900 flex flex-col justify-center items-center text-white text-center px-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">{t[lang].title}</h1>
      <p className="max-w-2xl text-lg mb-6">{t[lang].desc}</p>
      <a href="#contact" className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-semibold">
        {t[lang].btn}
      </a>
    </section>
  );
}
