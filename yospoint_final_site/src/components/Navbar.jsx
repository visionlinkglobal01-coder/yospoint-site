import React from "react";

export default function Navbar({ lang, setLang }) {
  const t = {
    es: { services: "Servicios", products: "Productos", contact: "Contacto", langBtn: "EN" },
    en: { services: "Services", products: "Products", contact: "Contact", langBtn: "ES" },
  };

  return (
    <nav className="bg-blue-800 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">YosPoint</div>
      <ul className="flex gap-6">
        <li><a href="#services" className="hover:text-yellow-300">{t[lang].services}</a></li>
        <li><a href="#products" className="hover:text-yellow-300">{t[lang].products}</a></li>
        <li><a href="#contact" className="hover:text-yellow-300">{t[lang].contact}</a></li>
        <li>
          <button onClick={() => setLang(lang === "es" ? "en" : "es")} className="bg-yellow-500 text-black px-2 py-1 rounded">
            {t[lang].langBtn}
          </button>
        </li>
      </ul>
    </nav>
  );
}
