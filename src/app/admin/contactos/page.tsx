import { requireAdmin } from "@/lib/admin";
import Link from "next/link";

export default async function AdminContactos() {
  const { supabase } = await requireAdmin();

  const [{ data: contactos }, { data: calificaciones }] = await Promise.all([
    supabase
      .from("contactos")
      .select(
        "id, mensaje, calificacion_pendiente, created_at, solicitante:perfiles!solicitante_id(id, nombre), destinatario:perfiles!destinatario_id(id, nombre)"
      )
      .order("created_at", { ascending: false })
      .limit(30),
    supabase
      .from("calificaciones")
      .select(
        "id, cumplimiento, calidad, tiempo_respuesta, experiencia_general, comentario, created_at, calificador:perfiles!calificador_id(id, nombre), calificado:perfiles!calificado_id(id, nombre)"
      )
      .order("created_at", { ascending: false })
      .limit(30),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-verde-oscuro mb-6">
        Contactos y Calificaciones
      </h1>

      {/* Contactos */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
        <div className="px-5 py-4 border-b bg-gray-50">
          <h2 className="font-semibold text-verde-oscuro">
            Contactos recientes ({contactos?.length || 0})
          </h2>
        </div>
        {contactos && contactos.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="px-5 py-3 font-medium">Solicitante</th>
                  <th className="px-5 py-3 font-medium">Destinatario</th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">
                    Mensaje
                  </th>
                  <th className="px-5 py-3 font-medium">Calif. pendiente</th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Fecha
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {contactos.map((contacto) => {
                  const solicitante = contacto.solicitante as unknown as {
                    id: string;
                    nombre: string;
                  } | null;
                  const destinatario = contacto.destinatario as unknown as {
                    id: string;
                    nombre: string;
                  } | null;
                  return (
                    <tr key={contacto.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3">
                        {solicitante?.id ? (
                          <Link
                            href={`/admin/usuarios/${solicitante.id}`}
                            className="text-verde-agrored hover:underline"
                          >
                            {solicitante.nombre}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-3">
                        {destinatario?.id ? (
                          <Link
                            href={`/admin/usuarios/${destinatario.id}`}
                            className="text-verde-agrored hover:underline"
                          >
                            {destinatario.nombre}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-3 text-gray-600 hidden md:table-cell max-w-xs truncate">
                        {contacto.mensaje || "—"}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            contacto.calificacion_pendiente
                              ? "bg-amber-100 text-amber-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {contacto.calificacion_pendiente ? "Pendiente" : "Completada"}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-gray-400 text-xs hidden lg:table-cell">
                        {new Date(contacto.created_at).toLocaleDateString(
                          "es-CL"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-12">
            No hay contactos registrados
          </p>
        )}
      </div>

      {/* Calificaciones */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b bg-gray-50">
          <h2 className="font-semibold text-verde-oscuro">
            Calificaciones recientes ({calificaciones?.length || 0})
          </h2>
        </div>
        {calificaciones && calificaciones.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="px-5 py-3 font-medium">De</th>
                  <th className="px-5 py-3 font-medium">Para</th>
                  <th className="px-5 py-3 font-medium">Cumpl.</th>
                  <th className="px-5 py-3 font-medium hidden sm:table-cell">
                    Calid.
                  </th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">
                    Resp.
                  </th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">
                    Gral.
                  </th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Comentario
                  </th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Fecha
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {calificaciones.map((cal) => {
                  const calificador = cal.calificador as unknown as {
                    id: string;
                    nombre: string;
                  } | null;
                  const calificado = cal.calificado as unknown as {
                    id: string;
                    nombre: string;
                  } | null;
                  return (
                    <tr key={cal.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3">
                        {calificador?.id ? (
                          <Link
                            href={`/admin/usuarios/${calificador.id}`}
                            className="text-verde-agrored hover:underline"
                          >
                            {calificador.nombre}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-3">
                        {calificado?.id ? (
                          <Link
                            href={`/admin/usuarios/${calificado.id}`}
                            className="text-verde-agrored hover:underline"
                          >
                            {calificado.nombre}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-3 font-medium">
                        {cal.cumplimiento}/5
                      </td>
                      <td className="px-5 py-3 font-medium hidden sm:table-cell">
                        {cal.calidad}/5
                      </td>
                      <td className="px-5 py-3 font-medium hidden md:table-cell">
                        {cal.tiempo_respuesta}/5
                      </td>
                      <td className="px-5 py-3 font-medium hidden md:table-cell">
                        {cal.experiencia_general}/5
                      </td>
                      <td className="px-5 py-3 text-gray-600 hidden lg:table-cell max-w-xs truncate">
                        {cal.comentario || "—"}
                      </td>
                      <td className="px-5 py-3 text-gray-400 text-xs hidden lg:table-cell">
                        {new Date(cal.created_at).toLocaleDateString("es-CL")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-12">
            No hay calificaciones registradas
          </p>
        )}
      </div>
    </div>
  );
}
