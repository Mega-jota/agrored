import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndiceConfiabilidad from "@/components/IndiceConfiabilidad";
import { REGIONES_CHILE } from "@/types/database";

export default async function OfertasPage({
  searchParams,
}: {
  searchParams: Promise<{ producto?: string; region?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("ofertas")
    .select(
      `*, cultivo:cultivos(nombre, categoria), perfil:perfiles!productor_id(nombre, region, telefono, indice_confiabilidad, total_calificaciones)`
    )
    .eq("estado", "activa")
    .order("created_at", { ascending: false });

  if (params.region) {
    query = query.eq("region", params.region);
  }

  const { data: ofertas } = await query;

  const { data: cultivos } = await supabase
    .from("cultivos")
    .select("id, nombre, categoria")
    .order("nombre");

  const filteredOfertas = params.producto
    ? ofertas?.filter((o: any) =>
        o.cultivo?.nombre?.toLowerCase().includes(params.producto!.toLowerCase())
      )
    : ofertas;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gris-campo">
        <div className="bg-verde-agrored text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-2">Ofertas de Productos</h1>
            <p className="text-green-200">
              Encuentra productos frescos directamente del campo
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filtros */}
          <form className="bg-white rounded-xl p-6 shadow-sm mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Producto
                </label>
                <input
                  type="text"
                  name="producto"
                  defaultValue={params.producto}
                  placeholder="Buscar producto..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Región
                </label>
                <select
                  name="region"
                  defaultValue={params.region}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
                >
                  <option value="">Todas las regiones</option>
                  {REGIONES_CHILE.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-verde-agrored text-white px-6 py-2 rounded-lg hover:bg-verde-oscuro transition"
                >
                  Buscar
                </button>
              </div>
            </div>
          </form>

          {/* Resultados */}
          {filteredOfertas && filteredOfertas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOfertas.map((oferta: any) => (
                <div
                  key={oferta.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
                >
                  <div className="bg-verde-claro/10 p-4 border-b">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-medium text-verde-agrored bg-verde-claro/20 px-2 py-1 rounded-full">
                          {oferta.cultivo?.categoria}
                        </span>
                        <h3 className="text-lg font-bold text-verde-oscuro mt-2">
                          {oferta.cultivo?.nombre}
                        </h3>
                        {oferta.variedad && (
                          <p className="text-sm text-gray-500">
                            Var: {oferta.variedad}
                          </p>
                        )}
                      </div>
                      {oferta.precio_por_unidad && (
                        <div className="text-right">
                          <span className="text-2xl font-bold text-verde-agrored">
                            ${oferta.precio_por_unidad.toLocaleString("es-CL")}
                          </span>
                          <span className="text-sm text-gray-500">
                            /{oferta.unidad}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Cantidad</span>
                      <span className="font-medium">
                        {oferta.cantidad.toLocaleString("es-CL")}{" "}
                        {oferta.unidad}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Disponible</span>
                      <span className="font-medium">
                        {new Date(
                          oferta.fecha_disponibilidad
                        ).toLocaleDateString("es-CL")}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Región</span>
                      <span className="font-medium">{oferta.region}</span>
                    </div>

                    {oferta.descripcion && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {oferta.descripcion}
                      </p>
                    )}

                    {/* Productor e Índice */}
                    <div className="border-t pt-3 mt-3">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-sm">
                            {oferta.perfil?.nombre}
                          </p>
                          <p className="text-xs text-gray-500">
                            {oferta.perfil?.region}
                          </p>
                        </div>
                      </div>
                      <IndiceConfiabilidad
                        indice={oferta.perfil?.indice_confiabilidad || 0}
                        total={oferta.perfil?.total_calificaciones || 0}
                        size="sm"
                      />
                    </div>

                    {/* WhatsApp */}
                    {oferta.perfil?.telefono && (
                      <a
                        href={`https://wa.me/${oferta.perfil.telefono.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `Hola, vi tu oferta de ${oferta.cultivo?.nombre} (${oferta.cantidad} ${oferta.unidad}) en AGrored y me interesa. ¿Podemos conversar?`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center bg-green-500 text-white py-2.5 rounded-lg hover:bg-green-600 transition font-medium"
                      >
                        💬 Contactar por WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="text-5xl mb-4 block">🌾</span>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No hay ofertas disponibles
              </h3>
              <p className="text-gray-500 mb-6">
                Sé el primero en publicar una oferta
              </p>
              <Link
                href="/ofertas/nueva"
                className="bg-verde-agrored text-white px-6 py-3 rounded-lg hover:bg-verde-oscuro transition"
              >
                Publicar oferta
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
