import { requireAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import Link from "next/link";
import IndiceConfiabilidad from "@/components/IndiceConfiabilidad";
import VerificacionForm from "@/components/admin/VerificacionForm";

export default async function AdminUsuarioDetalle({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await requireAdmin();
  const { id } = await params;

  const { data: perfil } = await supabase
    .from("perfiles")
    .select("*")
    .eq("id", id)
    .single();

  if (!perfil) redirect("/admin/usuarios");

  const isProductor = perfil.es_productor;
  const isComprador = perfil.es_comprador;

  const [
    { data: datosProductor },
    { data: datosComprador },
    { data: ofertasData },
    { data: necesidadesData },
    { data: calificaciones },
  ] = await Promise.all([
    isProductor
      ? supabase.from("productores").select("*").eq("id", id).single()
      : Promise.resolve({ data: null }),
    isComprador
      ? supabase.from("compradores").select("*").eq("id", id).single()
      : Promise.resolve({ data: null }),
    isProductor
      ? supabase
          .from("ofertas")
          .select("id, cultivo_id, cantidad, unidad, region, estado, created_at, cultivo:cultivos(nombre)")
          .eq("productor_id", id)
          .order("created_at", { ascending: false })
          .limit(10)
      : Promise.resolve({ data: [] as any[] }),
    isComprador
      ? supabase
          .from("necesidades")
          .select("id, cultivo_id, cantidad, unidad, region_preferencia, estado, created_at, cultivo:cultivos(nombre)")
          .eq("comprador_id", id)
          .order("created_at", { ascending: false })
          .limit(10)
      : Promise.resolve({ data: [] as any[] }),
    supabase
      .from("calificaciones")
      .select("*, calificador:perfiles!calificador_id(nombre)")
      .eq("calificado_id", id)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const ofertas = ofertasData || [];
  const necesidades = necesidadesData || [];

  const estadoBadge = (estado: string) => {
    const styles: Record<string, string> = {
      activa: "bg-green-100 text-green-700",
      cerrada: "bg-gray-100 text-gray-700",
      expirada: "bg-red-100 text-red-700",
      pendiente: "bg-amber-100 text-amber-700",
      verificado: "bg-green-100 text-green-700",
      rechazado: "bg-red-100 text-red-700",
    };
    return styles[estado] || "bg-gray-100 text-gray-700";
  };

  const renderPublicaciones = (pubs: Record<string, unknown>[], tipo: "ofertas" | "necesidades") => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-gray-500">
            <th className="pb-3 font-medium">Producto</th>
            <th className="pb-3 font-medium">Cantidad</th>
            <th className="pb-3 font-medium hidden sm:table-cell">
              {tipo === "ofertas" ? "Región" : "Región pref."}
            </th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium hidden md:table-cell">Fecha</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {pubs.map((pub) => (
            <tr key={pub.id as string} className="hover:bg-gray-50">
              <td className="py-3 font-medium">
                {(pub.cultivo as unknown as Record<string, string>)?.nombre || "—"}
              </td>
              <td className="py-3">
                {pub.cantidad as number} {pub.unidad as string}
              </td>
              <td className="py-3 text-gray-600 hidden sm:table-cell">
                {(pub.region as string) || (pub.region_preferencia as string) || "—"}
              </td>
              <td className="py-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${estadoBadge(pub.estado as string)}`}>
                  {pub.estado as string}
                </span>
              </td>
              <td className="py-3 text-gray-400 text-xs hidden md:table-cell">
                {new Date(pub.created_at as string).toLocaleDateString("es-CL")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <Link
        href="/admin/usuarios"
        className="text-sm text-verde-agrored hover:underline mb-4 inline-block"
      >
        &larr; Volver a usuarios
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-verde-claro/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">
                  {isProductor && isComprador ? "🌾🏪" : isProductor ? "🌾" : "🏪"}
                </span>
              </div>
              <h1 className="text-xl font-bold text-verde-oscuro">
                {perfil.nombre}
              </h1>
              <p className="text-sm text-gray-500">{perfil.email}</p>
              <div className="mt-2 flex justify-center gap-1">
                {isProductor && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-verde-claro/10 text-verde-agrored">
                    Productor
                  </span>
                )}
                {isComprador && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-tierra-claro/10 text-tierra">
                    Comprador
                  </span>
                )}
              </div>
            </div>

            <div className="border-t pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">RUT</span>
                <span className="font-medium">{perfil.rut}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Teléfono</span>
                <span className="font-medium">{perfil.telefono}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Región</span>
                <span className="font-medium">{perfil.region || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Comuna</span>
                <span className="font-medium">{perfil.comuna || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Registro</span>
                <span className="font-medium">
                  {new Date(perfil.created_at).toLocaleDateString("es-CL")}
                </span>
              </div>
            </div>
          </div>

          {/* Trust index */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-3">
              Índice de Confiabilidad
            </h3>
            <IndiceConfiabilidad
              indice={perfil.indice_confiabilidad}
              total={perfil.total_calificaciones}
              size="lg"
            />
          </div>

          {/* Datos productor */}
          {datosProductor && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-medium text-gray-500 mb-3">
                Datos del predio
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Predio</span>
                  <span className="font-medium">{datosProductor.nombre_predio}</span>
                </div>
                {datosProductor.cultivos_principales &&
                  (datosProductor.cultivos_principales as string[]).length > 0 && (
                    <div>
                      <span className="text-gray-500 block mb-1">Cultivos</span>
                      <div className="flex flex-wrap gap-1">
                        {(datosProductor.cultivos_principales as string[]).map((c: string) => (
                          <span
                            key={c}
                            className="px-2 py-0.5 bg-verde-claro/10 text-verde-oscuro text-xs rounded-full"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          )}

          {/* Datos comprador */}
          {datosComprador && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-medium text-gray-500 mb-3">
                Datos de la empresa
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Empresa</span>
                  <span className="font-medium">{datosComprador.empresa}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tipo</span>
                  <span className="font-medium">{datosComprador.tipo}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Verification actions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-verde-oscuro">
              Acciones de verificación
            </h2>
            <VerificacionForm
              userId={id}
              currentEstado={perfil.verificacion_identidad}
              tipo="identidad"
            />
            {isProductor && datosProductor && (
              <VerificacionForm
                userId={id}
                currentEstado={datosProductor.verificacion_predio}
                tipo="predio"
              />
            )}
          </div>

          {/* Ofertas */}
          {isProductor && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-verde-oscuro mb-4">
                Ofertas ({ofertas.length})
              </h2>
              {ofertas.length > 0 ? (
                renderPublicaciones(ofertas, "ofertas")
              ) : (
                <p className="text-gray-400 text-center py-6">Sin ofertas</p>
              )}
            </div>
          )}

          {/* Necesidades */}
          {isComprador && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-verde-oscuro mb-4">
                Necesidades ({necesidades.length})
              </h2>
              {necesidades.length > 0 ? (
                renderPublicaciones(necesidades, "necesidades")
              ) : (
                <p className="text-gray-400 text-center py-6">Sin necesidades</p>
              )}
            </div>
          )}

          {/* Ratings received */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-verde-oscuro mb-4">
              Calificaciones recibidas ({calificaciones?.length || 0})
            </h2>
            {calificaciones && calificaciones.length > 0 ? (
              <div className="space-y-4">
                {calificaciones.map((cal) => (
                  <div
                    key={cal.id}
                    className="border rounded-xl p-4 hover:bg-gray-50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">
                        {(cal.calificador as unknown as Record<string, string>)?.nombre || "Usuario"}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(cal.created_at).toLocaleDateString("es-CL")}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">Cumplimiento</span>
                        <p className="font-bold text-verde-agrored">{cal.cumplimiento}/5</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Calidad</span>
                        <p className="font-bold text-verde-agrored">{cal.calidad}/5</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Respuesta</span>
                        <p className="font-bold text-verde-agrored">{cal.tiempo_respuesta}/5</p>
                      </div>
                      <div>
                        <span className="text-gray-500">General</span>
                        <p className="font-bold text-verde-agrored">{cal.experiencia_general}/5</p>
                      </div>
                    </div>
                    {cal.comentario && (
                      <p className="text-sm text-gray-600 mt-2 italic">
                        &ldquo;{cal.comentario}&rdquo;
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-6">Sin calificaciones</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
