import { requireAdmin } from "@/lib/admin";
import Link from "next/link";
import { REGIONES_CHILE } from "@/types/database";

export default async function AdminUsuarios({
  searchParams,
}: {
  searchParams: Promise<{
    buscar?: string;
    tipo?: string;
    verificacion?: string;
    region?: string;
  }>;
}) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;

  let query = supabase
    .from("perfiles")
    .select("id, nombre, email, tipo, es_productor, es_comprador, region, telefono, verificacion_identidad, indice_confiabilidad, total_calificaciones, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (params.buscar) {
    query = query.or(
      `nombre.ilike.%${params.buscar}%,email.ilike.%${params.buscar}%`
    );
  }
  if (params.tipo === "productor") {
    query = query.eq("es_productor", true);
  } else if (params.tipo === "comprador") {
    query = query.eq("es_comprador", true);
  }
  if (params.verificacion) {
    query = query.eq("verificacion_identidad", params.verificacion);
  }
  if (params.region) {
    query = query.eq("region", params.region);
  }

  const { data: usuarios } = await query;

  const verificacionBadge = (estado: string) => {
    const styles: Record<string, string> = {
      pendiente: "bg-amber-100 text-amber-700",
      verificado: "bg-green-100 text-green-700",
      rechazado: "bg-red-100 text-red-700",
    };
    return styles[estado] || "bg-gray-100 text-gray-700";
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-verde-oscuro mb-6">Usuarios</h1>

      {/* Filters */}
      <form className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Buscar
            </label>
            <input
              type="text"
              name="buscar"
              defaultValue={params.buscar}
              placeholder="Nombre o email..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Tipo
            </label>
            <select
              name="tipo"
              defaultValue={params.tipo}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            >
              <option value="">Todos</option>
              <option value="productor">Productor</option>
              <option value="comprador">Comprador</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Verificación
            </label>
            <select
              name="verificacion"
              defaultValue={params.verificacion}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            >
              <option value="">Todas</option>
              <option value="pendiente">Pendiente</option>
              <option value="verificado">Verificado</option>
              <option value="rechazado">Rechazado</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Región
            </label>
            <select
              name="region"
              defaultValue={params.region}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            >
              <option value="">Todas</option>
              {REGIONES_CHILE.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-verde-agrored text-white text-sm rounded-lg hover:bg-verde-oscuro transition"
          >
            Filtrar
          </button>
          <a
            href="/admin/usuarios"
            className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition"
          >
            Limpiar
          </a>
        </div>
      </form>

      {/* Users table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {usuarios && usuarios.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50 text-left text-gray-500">
                  <th className="px-5 py-3 font-medium">Nombre</th>
                  <th className="px-5 py-3 font-medium">Tipo</th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">
                    Región
                  </th>
                  <th className="px-5 py-3 font-medium">Verificación</th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Índice
                  </th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Registro
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {usuarios.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3">
                      <Link
                        href={`/admin/usuarios/${user.id}`}
                        className="text-verde-agrored hover:underline font-medium"
                      >
                        {user.nombre}
                      </Link>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </td>
                    <td className="px-5 py-3 space-x-1">
                      {user.es_productor && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-verde-claro/10 text-verde-agrored">
                          🌾
                        </span>
                      )}
                      {user.es_comprador && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-tierra-claro/10 text-tierra">
                          🏪
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-gray-600 hidden md:table-cell">
                      {user.region || "—"}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${verificacionBadge(
                          user.verificacion_identidad
                        )}`}
                      >
                        {user.verificacion_identidad}
                      </span>
                    </td>
                    <td className="px-5 py-3 hidden lg:table-cell">
                      {user.indice_confiabilidad > 0 ? (
                        <span className="font-medium text-verde-agrored">
                          {Number(user.indice_confiabilidad).toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-gray-400 text-xs hidden lg:table-cell">
                      {new Date(user.created_at).toLocaleDateString("es-CL")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-12">
            No se encontraron usuarios
          </p>
        )}
      </div>
    </div>
  );
}
