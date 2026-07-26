import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ComoFuncionaPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="bg-verde-agrored text-white py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">¿Cómo funciona AGrored?</h1>
            <p className="text-xl text-green-200">
              Conectamos productores y compradores en 3 simples pasos
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="space-y-16">
            {/* Paso 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 bg-verde-claro/10 rounded-3xl flex items-center justify-center text-5xl shrink-0">
                📝
              </div>
              <div>
                <span className="text-verde-claro font-bold text-sm">PASO 1</span>
                <h2 className="text-2xl font-bold text-verde-oscuro mt-1 mb-3">
                  Crea tu perfil
                </h2>
                <p className="text-gray-600 mb-3">
                  Regístrate como <strong>productor</strong> o <strong>comprador</strong>.
                  Completa tus datos, indica tu región y los productos que manejas.
                </p>
                <p className="text-gray-600">
                  Verifica tu identidad subiendo tu RUT para aumentar tu
                  <strong> Índice de Confiabilidad</strong> desde el primer día.
                </p>
              </div>
            </div>

            {/* Paso 2 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 bg-verde-claro/10 rounded-3xl flex items-center justify-center text-5xl shrink-0">
                📦
              </div>
              <div>
                <span className="text-verde-claro font-bold text-sm">PASO 2</span>
                <h2 className="text-2xl font-bold text-verde-oscuro mt-1 mb-3">
                  Publica o busca
                </h2>
                <p className="text-gray-600 mb-3">
                  <strong>Productores:</strong> Publican sus ofertas con producto, cantidad,
                  precio y fecha de disponibilidad.
                </p>
                <p className="text-gray-600">
                  <strong>Compradores:</strong> Publican sus necesidades indicando qué
                  producto buscan, cuánto necesitan y para cuándo.
                </p>
              </div>
            </div>

            {/* Paso 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 bg-verde-claro/10 rounded-3xl flex items-center justify-center text-5xl shrink-0">
                💬
              </div>
              <div>
                <span className="text-verde-claro font-bold text-sm">PASO 3</span>
                <h2 className="text-2xl font-bold text-verde-oscuro mt-1 mb-3">
                  Conecta directo por WhatsApp
                </h2>
                <p className="text-gray-600 mb-3">
                  Encontraste lo que buscas? Con un clic envías un mensaje
                  pre-llenado por WhatsApp directamente al productor o comprador.
                  Sin intermediarios.
                </p>
                <p className="text-gray-600">
                  Después de cerrar el negocio, ambos se califican mutuamente
                  para construir su reputación en la plataforma.
                </p>
              </div>
            </div>
          </div>

          {/* Índice de Confiabilidad */}
          <div className="mt-20 bg-crema rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-verde-oscuro">
                El Índice de Confiabilidad
              </h2>
              <p className="text-gray-600 mt-2">
                Tu reputación es tu activo más valioso
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-verde-agrored mb-3">Para Productores</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex gap-2"><span className="text-verde-claro">✓</span> Cumplimiento de entregas</li>
                  <li className="flex gap-2"><span className="text-verde-claro">✓</span> Calidad del producto</li>
                  <li className="flex gap-2"><span className="text-verde-claro">✓</span> Tiempo de respuesta</li>
                  <li className="flex gap-2"><span className="text-verde-claro">✓</span> Verificación de identidad y predio</li>
                  <li className="flex gap-2"><span className="text-verde-claro">✓</span> Antigüedad en la plataforma</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-tierra mb-3">Para Compradores</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex gap-2"><span className="text-tierra-claro">✓</span> Historial de pagos</li>
                  <li className="flex gap-2"><span className="text-tierra-claro">✓</span> Seriedad en las negociaciones</li>
                  <li className="flex gap-2"><span className="text-tierra-claro">✓</span> Tiempo de respuesta</li>
                  <li className="flex gap-2"><span className="text-tierra-claro">✓</span> Cumplimiento de acuerdos</li>
                  <li className="flex gap-2"><span className="text-tierra-claro">✓</span> Verificación de identidad</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <h2 className="text-2xl font-bold text-verde-oscuro mb-4">
              ¿Listo para comenzar?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/registro?tipo=productor"
                className="bg-verde-agrored text-white px-8 py-3 rounded-xl font-semibold hover:bg-verde-oscuro transition"
              >
                🌾 Soy Productor
              </Link>
              <Link
                href="/auth/registro?tipo=comprador"
                className="bg-tierra text-white px-8 py-3 rounded-xl font-semibold hover:bg-tierra-claro transition"
              >
                🏪 Soy Comprador
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
