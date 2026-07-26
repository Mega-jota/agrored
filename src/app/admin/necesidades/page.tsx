import { requireAdmin } from "@/lib/admin";
import Link from "next/link";
import { REGIONES_CHILE } from "@/types/database";
import EstadoPublicacionSelect from "@/components/admin/EstadoPublicacionSelect";

export default async function AdminNecesidades({
  searchParams,
}: {
  searchParams: Promise<{
    buscar?: string;
    estado?: string;
    region?: string;
  }>;
}) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;

  let query = supabase
    .from("necesidades")
    .select(
      "id, cantidad, unidad, region_preferencia, estado, fecha_limite, created_at, cultivo:cultivos(nombre), perfil:perfiles!comprador_id(nombre, id)"
    )
    .order("created_at", { ascending: false })
    .limit(50);

  if (params.buscar) {
    query = query.ilike("cultivo.nombre", `%${params.buscar}%`);
  }
  if (params.estado) {
    query = query.eq("estado", params.estado);
  }
  if (params.region) {
    query = query.eq("region_preferencia", params.region);
  }

  const { data: necesidades } = await query;

  return (
    <div>
      <h1 className="text-2xl font-bold text-verde-oscuro mb-6">
        Moderación de Necesidades
      </h1>

      {/* Filters */}
      <form className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Producto
            </label>
            <input
              type="text"
              name="buscar"
              defaultValue={params.buscar}
              placeholder="Buscar producto..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Estado
            </label>
            <select
              name="estado"
              defaultValue={params.estado}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            >
              <option value="">Todos</option>
              <option value="activa">Activa</option>
              <option value="cerrada">Cerrada</option>
              <option value="expirada">Expirada</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Región preferida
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
            href="/admin/necesidades"
            className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition"
          >
            Limpiar
          </a>
        </div>
      </form>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {necesidades && necesidades.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50 text-left text-gray-500">
                  <th className="px-5 py-3 font-medium">Producto</th>
                  <th className="px-5 py-3 font-medium">Comprador</th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">
                    Cantidad
                  </th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Región pref.
                  </th>
                  <th className="px-5 py-3 font-medium">Estado</th>
                  <th className="px-5 py-3 font-medium hidden lg:table-cell">
                    Fecha límite
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {necesidades.map((nec) => {
                  const cultivo = nec.cultivo as unknown as Record<string, string> | null;
                  const perfil = nec.perfil as unknown as Record<string, string> | null;
                  return (
                    <tr key={nec.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3 font-medium">
                        {cultivo?.nombre || "—"}
                      </td>
                      <td className="px-5 py-3">
                        {perfil?.id ? (
                          <Link
                            href={`/admin/usuarios/${perfil.id}`}
                            className="text-verde-agrored hover:underline"
                          >
                            {perfil.nombre}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-3 text-gray-600 hidden md:table-cell">
                        {nec.cantidad} {nec.unidad}
                      </td>
                      <td className="px-5 py-3 text-gray-600 hidden lg:table-cell">
                        {nec.region_preferencia || "—"}
                      </td>
                      <td className="px-5 py-3">
                        <EstadoPublicacionSelect
                          id={nec.id}
                          table="necesidades"
                          currentEstado={nec.estado}
                        />
                      </td>
                      <td className="px-5 py-3 text-gray-400 text-xs hidden lg:table-cell">
                        {new Date(nec.fecha_limite).toLocaleDateString("es-CL")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-12">
            No se encontraron necesidades
          </p>
        )}
      </div>
    </div>
  );
}
