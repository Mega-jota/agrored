import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndiceConfiabilidad from "@/components/IndiceConfiabilidad";
import LogoutButton from "@/components/LogoutButton";

export default async function PanelPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: perfil } = await supabase
    .from("perfiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!perfil) redirect("/auth/registro");

  const { data: calificaciones } = await supabase
    .from("calificaciones")
    .select("*, calificador:perfiles!calificador_id(nombre)")
    .eq("calificado_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5);

  let misPublicaciones: any[] = [];
  if (perfil.tipo === "productor") {
    const { data } = await supabase
      .from("ofertas")
      .select("*, cultivo:cultivos(nombre)")
      .eq("productor_id", user.id)
      .order("created_at", { ascending: false });
    misPublicaciones = data || [];
  } else {
    const { data } = await supabase
      .from("necesidades")
      .select("*, cultivo:cultivos(nombre)")
      .eq("comprador_id", user.id)
      .order("created_at", { ascending: false });
    misPublicaciones = data || [];
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gris-campo py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-verde-oscuro">
                Hola, {perfil.nombre.split(" ")[0]}
              </h1>
              <p className="text-gray-600">
                {perfil.tipo === "productor" ? "🌾 Productor" : "🏪 Comprador"}{" "}
                · {perfil.region}
              </p>
            </div>
            <div className="flex gap-3">
              {perfil.tipo === "productor" ? (
                <Link
                  href="/ofertas/nueva"
                  className="bg-verde-agrored text-white px-6 py-2.5 rounded-lg hover:bg-verde-oscuro transition font-medium"
                >
                  + Nueva oferta
                </Link>
              ) : (
                <Link
                  href="/necesidades/nueva"
                  className="bg-tierra text-white px-6 py-2.5 rounded-lg hover:bg-tierra-claro transition font-medium"
                >
                  + Nueva necesidad
                </Link>
              )}
              <LogoutButton />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Columna izquierda: Índice y Perfil */}
            <div className="space-y-6">
              {/* Índice de Confiabilidad */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-verde-oscuro mb-4">
                  Mi Índice de Confiabilidad
                </h2>
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-verde-claro">
                    {perfil.indice_confiabilidad > 0
                      ? Number(perfil.indice_confiabilidad).toFixed(1)
                      : "—"}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">de 5.0</div>
                </div>
                <IndiceConfiabilidad
                  indice={Number(perfil.indice_confiabilidad)}
                  total={perfil.total_calificaciones}
                  size="lg"
                />
                <div className="mt-4 text-center">
                  <span className="text-sm text-gray-500">
                    {perfil.total_calificaciones} calificaciones recibidas
                  </span>
                </div>
                {perfil.verificacion_identidad === "pendiente" && (
                  <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
                    Verifica tu identidad para mejorar tu índice
                  </div>
                )}
              </div>

              {/* Datos del perfil */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-verde-oscuro mb-4">
                  Mi Perfil
                </h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Nombre</dt>
                    <dd className="font-medium">{perfil.nombre}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">RUT</dt>
                    <dd className="font-medium">{perfil.rut}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Email</dt>
                    <dd className="font-medium">{perfil.email}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Teléfono</dt>
                    <dd className="font-medium">{perfil.telefono}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Verificación</dt>
                    <dd>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          perfil.verificacion_identidad === "verificado"
                            ? "bg-green-100 text-green-800"
                            : perfil.verificacion_identidad === "rechazado"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {perfil.verificacion_identidad}
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Columna derecha: Publicaciones y Calificaciones */}
            <div className="lg:col-span-2 space-y-6">
              {/* Mis publicaciones */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-verde-oscuro">
                    {perfil.tipo === "productor"
                      ? "Mis Ofertas"
                      : "Mis Necesidades"}
                  </h2>
                  <span className="text-sm text-gray-500">
                    {misPublicaciones.length} publicaciones
                  </span>
                </div>

                {misPublicaciones.length > 0 ? (
                  <div className="space-y-3">
                    {misPublicaciones.map((pub) => (
                      <div
                        key={pub.id}
                        className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition"
                      >
                        <div>
                          <p className="font-medium">
                            {pub.cultivo?.nombre}
                            {pub.variedad && ` — ${pub.variedad}`}
                          </p>
                          <p className="text-sm text-gray-500">
                            {pub.cantidad} {pub.unidad} · {pub.region || pub.region_preferencia}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          {pub.precio_por_unidad && (
                            <span className="text-verde-agrored font-bold">
                              ${pub.precio_por_unidad.toLocaleString("es-CL")}
                            </span>
                          )}
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              pub.estado === "activa"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {pub.estado}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No tienes publicaciones aún</p>
                    <Link
                      href={
                        perfil.tipo === "productor"
                          ? "/ofertas/nueva"
                          : "/necesidades/nueva"
                      }
                      className="text-verde-agrored font-medium hover:underline mt-2 inline-block"
                    >
                      Crear mi primera publicación
                    </Link>
                  </div>
                )}
              </div>

              {/* Calificaciones recibidas */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-verde-oscuro mb-4">
                  Últimas Calificaciones
                </h2>

                {calificaciones && calificaciones.length > 0 ? (
                  <div className="space-y-4">
                    {calificaciones.map((cal: any) => (
                      <div
                        key={cal.id}
                        className="border border-gray-100 rounded-xl p-4"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-medium text-sm">
                            {cal.calificador?.nombre}
                          </p>
                          <span className="text-xs text-gray-500">
                            {new Date(cal.created_at).toLocaleDateString(
                              "es-CL"
                            )}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">Cumplimiento</span>
                            <span className="text-tierra-claro">
                              {"★".repeat(cal.cumplimiento)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Calidad</span>
                            <span className="text-tierra-claro">
                              {"★".repeat(cal.calidad)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Respuesta</span>
                            <span className="text-tierra-claro">
                              {"★".repeat(cal.tiempo_respuesta)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">General</span>
                            <span className="text-tierra-claro">
                              {"★".repeat(cal.experiencia_general)}
                            </span>
                          </div>
                        </div>
                        {cal.comentario && (
                          <p className="mt-2 text-sm text-gray-600 italic">
                            &ldquo;{cal.comentario}&rdquo;
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>Aún no tienes calificaciones</p>
                    <p className="text-sm mt-1">
                      Publica ofertas y conecta para recibir feedback
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
