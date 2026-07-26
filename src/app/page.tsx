import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-verde-oscuro via-verde-agrored to-verde-claro text-white">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2260%22%20height%3D%2260%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221.5%22%20fill%3D%22rgba(255%2C255%2C255%2C0.1)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Conectamos el campo chileno con el mundo
              </h1>
              <p className="text-xl md:text-2xl text-green-100 mb-4">
                Directo. Sin intermediarios.
              </p>
              <p className="text-lg text-green-200 mb-10 max-w-2xl">
                La primera plataforma que conecta productores agrícolas con
                compradores, facilitando negocios rápidos, transparentes y
                confiables.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/auth/registro?tipo=productor"
                  className="bg-white text-verde-agrored px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-50 transition text-center shadow-lg"
                >
                  🌾 Soy Productor
                </Link>
                <Link
                  href="/auth/registro?tipo=comprador"
                  className="bg-tierra-claro text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-tierra transition text-center shadow-lg"
                >
                  🏪 Soy Comprador
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Propuesta de Valor */}
        <section className="py-20 bg-gris-campo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-verde-oscuro mb-4">
              ¿Por qué AGrored?
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Tres pilares que transforman el comercio agrícola en Chile
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold text-verde-agrored mb-3">
                  Confianza
                </h3>
                <p className="text-gray-600">
                  Nuestro Índice de Confiabilidad garantiza que cada negocio se
                  realice con personas verificadas y bien evaluadas por la
                  comunidad.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-verde-agrored mb-3">
                  Transparencia
                </h3>
                <p className="text-gray-600">
                  Precios claros, cantidades exactas y calificaciones públicas.
                  Sin sorpresas, sin costos ocultos, sin intermediarios.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold text-verde-agrored mb-3">
                  Eficiencia
                </h3>
                <p className="text-gray-600">
                  Encuentra lo que necesitas en minutos. Publica tu oferta y
                  recibe contactos directos por WhatsApp al instante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Índice de Confiabilidad */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-sm font-semibold text-verde-claro uppercase tracking-wide">
                  Nuestro diferenciador
                </span>
                <h2 className="text-3xl font-bold text-verde-oscuro mt-2 mb-6">
                  Índice de Confiabilidad AGrored
                </h2>
                <p className="text-gray-600 mb-6">
                  Cada usuario tiene un puntaje público que refleja su
                  trayectoria en la plataforma. No es solo un número — es tu
                  reputación digital verificable.
                </p>
                <ul className="space-y-3">
                  {[
                    "Cumplimiento de entregas y pagos",
                    "Calidad del producto",
                    "Tiempo de respuesta",
                    "Verificación de identidad y predio",
                    "Antigüedad en la plataforma",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="text-verde-claro text-lg">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-crema to-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
                    <div className="w-12 h-12 bg-verde-claro/20 rounded-full flex items-center justify-center text-xl">
                      🌾
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Juan Pérez</p>
                      <p className="text-sm text-gray-500">
                        Productor · Región del Maule
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-verde-claro">
                        4.8
                      </div>
                      <div className="text-xs text-gray-500">★★★★★</div>
                    </div>
                  </div>
                  <div className="space-y-2 px-2">
                    {[
                      { label: "Cumplimiento", value: 95 },
                      { label: "Calidad", value: 98 },
                      { label: "Respuesta", value: 90 },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span className="w-28 text-gray-600">
                          {stat.label}
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-verde-claro h-2 rounded-full"
                            style={{ width: `${stat.value}%` }}
                          />
                        </div>
                        <span className="text-gray-700 font-medium w-10 text-right">
                          {stat.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-sm text-gray-500">
                    Basado en 47 calificaciones verificadas
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Números de Impacto */}
        <section className="py-16 bg-verde-agrored text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "500+", label: "Productores registrados" },
                { number: "200+", label: "Compradores activos" },
                { number: "1.000+", label: "Negocios facilitados" },
                { number: "15", label: "Regiones conectadas" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-green-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo Funciona */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-verde-oscuro mb-4">
              Así de simple
            </h2>
            <p className="text-center text-gray-600 mb-12">
              Tres pasos para conectar con el agro chileno
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  icon: "📝",
                  title: "Regístrate",
                  desc: "Crea tu perfil como productor o comprador. Verifica tu identidad para aumentar tu Índice de Confiabilidad.",
                },
                {
                  step: "2",
                  icon: "📦",
                  title: "Publica o busca",
                  desc: "Los productores publican sus ofertas y los compradores sus necesidades. Encuentra lo que buscas con nuestro buscador.",
                },
                {
                  step: "3",
                  icon: "💬",
                  title: "Conecta directo",
                  desc: "Contacta por WhatsApp con un mensaje pre-llenado. Cierra el negocio directo, sin intermediarios.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 bg-verde-claro/10 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
                    {item.icon}
                  </div>
                  <div className="inline-block bg-verde-claro text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    Paso {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-verde-oscuro mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section className="py-20 bg-gris-campo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-verde-oscuro mb-12">
              Lo que dicen nuestros usuarios
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "María González",
                  role: "Productora de berries · Ñuble",
                  quote:
                    "Antes dependía de intermediarios que se quedaban con la mayor parte. Con AGrored vendo directo a supermercados a mejor precio.",
                  rating: 4.9,
                },
                {
                  name: "Carlos Muñoz",
                  role: "Chef ejecutivo · Santiago",
                  quote:
                    "Encuentro productos frescos directamente del campo. El Índice de Confiabilidad me da seguridad de que recibiré lo que compro.",
                  rating: 4.7,
                },
                {
                  name: "Cooperativa Valle del Elqui",
                  role: "Productores de uva · Coquimbo",
                  quote:
                    "Nos unimos 15 productores y ahora vendemos volumen a exportadoras. AGrored nos dio visibilidad que antes no teníamos.",
                  rating: 4.8,
                },
              ].map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="bg-white rounded-2xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < Math.round(testimonial.rating)
                            ? "text-tierra-claro"
                            : "text-gray-300"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-verde-oscuro">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 bg-gradient-to-r from-verde-oscuro to-verde-agrored text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Únete a la red que está transformando el agro chileno
            </h2>
            <p className="text-green-200 text-lg mb-10">
              Regístrate gratis y empieza a conectar hoy mismo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/registro?tipo=productor"
                className="bg-white text-verde-agrored px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-50 transition shadow-lg"
              >
                🌾 Registrarme como Productor
              </Link>
              <Link
                href="/auth/registro?tipo=comprador"
                className="bg-tierra-claro text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-tierra transition shadow-lg"
              >
                🏪 Registrarme como Comprador
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
