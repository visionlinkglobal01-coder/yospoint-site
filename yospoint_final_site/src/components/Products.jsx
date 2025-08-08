import React from "react";

export default function Products({ lang }) {
  const t = {
    es: { title: "Productos Destacados" },
    en: { title: "Featured Products" },
  };

  return (
    <section id="products" className="py-16 text-center">
      <h2 className="text-3xl font-bold mb-8">{t[lang].title}</h2>
      <div className="grid md:grid-cols-3 gap-8 px-6">
        <div className="bg-white shadow-lg p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Producto A</h3>
          <p>Descripción breve del producto.</p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Producto B</h3>
          <p>Descripción breve del producto.</p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Producto C</h3>
          <p>Descripción breve del producto.</p>
        </div>
      </div>
    </section>
  );
}
