"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:contacto@agrored.cl?subject=${encodeURIComponent(
      `Contacto AGrored - ${form.nombre}`
    )}&body=${encodeURIComponent(
      `Nombre: ${form.nombre}\nEmail: ${form.email}\n\n${form.mensaje}`
    )}`;
    window.open(mailtoUrl);
    setSent(true);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gris-campo py-16">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-verde-oscuro text-center mb-2">
            Contacto
          </h1>
          <p className="text-center text-gray-600 mb-10">
            ¿Tienes preguntas? Escríbenos y te responderemos a la brevedad
          </p>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="grid gap-6 mb-8">
              <div className="flex items-center gap-4 p-4 bg-verde-claro/5 rounded-xl">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-medium text-verde-oscuro">Email</p>
                  <p className="text-gray-600">contacto@agrored.cl</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-verde-claro/5 rounded-xl">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="font-medium text-verde-oscuro">WhatsApp</p>
                  <p className="text-gray-600">+56 9 XXXX XXXX</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-verde-claro/5 rounded-xl">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-medium text-verde-oscuro">Ubicación</p>
                  <p className="text-gray-600">Santiago, Chile</p>
                </div>
              </div>
            </div>

            {sent ? (
              <div className="text-center py-8">
                <span className="text-4xl block mb-3">✅</span>
                <p className="text-verde-oscuro font-semibold text-lg">
                  Se abrió tu cliente de email
                </p>
                <p className="text-gray-500 mt-1">
                  Si no se abrió, escríbenos directamente a contacto@agrored.cl
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 text-verde-agrored font-medium hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mensaje
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.mensaje}
                    onChange={(e) =>
                      setForm({ ...form, mensaje: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
                    placeholder="¿En qué podemos ayudarte?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-verde-agrored text-white rounded-xl font-semibold hover:bg-verde-oscuro transition"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
