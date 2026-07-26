import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndiceConfiabilidad from "@/components/IndiceConfiabilidad";
import { REGIONES_CHILE } from "@/types/database";

export default async function NecesidadesPage({
  searchParams,
}: {
  searchParams: Promise<{ producto?: string; region?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("necesidades")
    .select(
      `*, cultivo:cultivos(nombre, categoria), perfil:perfiles!comprador_id(nombre, region, telefono, indice_confiabilidad, total_calificaciones)`
    )
    .eq("estado", "activa")
    .order("created_at", { ascending: false });

  if (params.region) {
    query = query.eq("region_preferencia", params.region);
  }

  const { data: necesidades } = await query;

  const filteredNecesidades = params.producto
    ? necesidades?.filter((n: any) =>
        n.cultivo?.nombre
          ?.toLowerCase()
          .includes(params.producto!.toLowerCase())
      )
    : necesidades;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gris-campo">
        <div className="bg-tierra text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-2">
              Necesidades de Compra
            </h1>
            <p className="text-yellow-100">
              Compradores buscando productos del campo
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-claro focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Región preferida
                </label>
                <select
                  name="region"
                  defaultValue={params.region}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-claro focus:border-transparent outline-none"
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
                  className="w-full bg-tierra text-white px-6 py-2 rounded-lg hover:bg-tierra-claro transition"
                >
                  Buscar
                </button>
              </div>
            </div>
          </form>

          {/* Resultados */}
          {filteredNecesidades && filteredNecesidades.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNecesidades.map((necesidad: any) => (
                <div
                  key={necesidad.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
                >
                  <div className="bg-tierra-claro/10 p-4 border-b">
                    <span className="text-xs font-medium text-tierra bg-tierra-claro/20 px-2 py-1 rounded-full">
                      {necesidad.cultivo?.categoria}
                    </span>
                    <h3 className="text-lg font-bold text-verde-oscuro mt-2">
                      Busco: {necesidad.cultivo?.nombre}
                    </h3>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Cantidad</span>
                      <span className="font-medium">
                        {necesidad.cantidad.toLocaleString("es-CL")}{" "}
                        {necesidad.unidad}
                      </span>
                    </div>
                    {necesidad.region_preferencia && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Región preferida</span>
                        <span className="font-medium">
                          {necesidad.region_preferencia}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Fecha límite</span>
                      <span className="font-medium">
                        {new Date(necesidad.fecha_limite).toLocaleDateString(
                          "es-CL"
                        )}
                      </span>
                    </div>

                    {necesidad.descripcion && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {necesidad.descripcion}
                      </p>
                    )}

                    <div className="border-t pt-3 mt-3">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-sm">
                            {necesidad.perfil?.nombre}
                          </p>
                          <p className="text-xs text-gray-500">Comprador</p>
                        </div>
                      </div>
                      <IndiceConfiabilidad
                        indice={necesidad.perfil?.indice_confiabilidad || 0}
                        total={necesidad.perfil?.total_calificaciones || 0}
                        size="sm"
                      />
                    </div>

                    {necesidad.perfil?.telefono && (
                      <a
                        href={`https://wa.me/${necesidad.perfil.telefono.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `Hola, vi tu necesidad de ${necesidad.cultivo?.nombre} (${necesidad.cantidad} ${necesidad.unidad}) en AGrored. Tengo producto disponible, ¿conversamos?`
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
              <span className="text-5xl mb-4 block">🏪</span>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No hay necesidades publicadas
              </h3>
              <p className="text-gray-500 mb-6">
                Sé el primero en publicar lo que necesitas
              </p>
              <Link
                href="/necesidades/nueva"
                className="bg-tierra text-white px-6 py-3 rounded-lg hover:bg-tierra-claro transition"
              >
                Publicar necesidad
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
