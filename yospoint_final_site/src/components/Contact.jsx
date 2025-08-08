import React from "react";

export default function Contact({ lang }) {
  const t = {
    es: { title: "Contáctanos", name: "Nombre", email: "Correo", msg: "Mensaje", btn: "Enviar" },
    en: { title: "Contact Us", name: "Name", email: "Email", msg: "Message", btn: "Send" },
  };

  return (
    <section id="contact" className="py-16 px-6 text-center bg-blue-50">
      <h2 className="text-3xl font-bold mb-8">{t[lang].title}</h2>
      <p className="mb-6">📧 evelyn@yospoint.com | 📱 WhatsApp: <a href="https://wa.me/8615367034203" className="text-blue-600">+86 153 6703 4203</a></p>
      <form className="max-w-xl mx-auto bg-white shadow-lg p-6 rounded-lg">
        <input type="text" placeholder={t[lang].name} className="w-full mb-4 p-3 border rounded-lg" />
        <input type="email" placeholder={t[lang].email} className="w-full mb-4 p-3 border rounded-lg" />
        <textarea placeholder={t[lang].msg} rows="5" className="w-full mb-4 p-3 border rounded-lg"></textarea>
        <button className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold">
          {t[lang].btn}
        </button>
      </form>
    </section>
  );
}
