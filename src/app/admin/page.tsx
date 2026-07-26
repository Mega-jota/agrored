import { requireAdmin } from "@/lib/admin";
import Link from "next/link";

export default async function AdminDashboard() {
  const { supabase } = await requireAdmin();

  const [
    { count: totalProductores },
    { count: totalCompradores },
    { count: ofertasActivas },
    { count: necesidadesActivas },
    { count: totalContactos },
    { count: verificacionesPendientes },
    { data: registrosRecientes },
  ] = await Promise.all([
    supabase
      .from("perfiles")
      .select("*", { count: "exact", head: true })
      .eq("es_productor", true),
    supabase
      .from("perfiles")
      .select("*", { count: "exact", head: true })
      .eq("es_comprador", true),
    supabase
      .from("ofertas")
      .select("*", { count: "exact", head: true })
      .eq("estado", "activa"),
    supabase
      .from("necesidades")
      .select("*", { count: "exact", head: true })
      .eq("estado", "activa"),
    supabase.from("contactos").select("*", { count: "exact", head: true }),
    supabase
      .from("perfiles")
      .select("*", { count: "exact", head: true })
      .eq("verificacion_identidad", "pendiente"),
    supabase
      .from("perfiles")
      .select("id, nombre, email, tipo, es_productor, es_comprador, region, verificacion_identidad, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const stats = [
    {
      label: "Productores",
      value: totalProductores ?? 0,
      color: "text-verde-agrored",
      bg: "bg-verde-claro/10",
      href: "/admin/usuarios?tipo=productor",
    },
    {
      label: "Compradores",
      value: totalCompradores ?? 0,
      color: "text-tierra",
      bg: "bg-tierra-claro/10",
      href: "/admin/usuarios?tipo=comprador",
    },
    {
      label: "Ofertas activas",
      value: ofertasActivas ?? 0,
      color: "text-verde-oscuro",
      bg: "bg-verde-claro/10",
      href: "/admin/ofertas",
    },
    {
      label: "Necesidades activas",
      value: necesidadesActivas ?? 0,
      color: "text-tierra",
      bg: "bg-tierra-claro/10",
      href: "/admin/necesidades",
    },
    {
      label: "Contactos",
      value: totalContactos ?? 0,
      color: "text-gray-700",
      bg: "bg-gray-100",
      href: "/admin/contactos",
    },
    {
      label: "Verificaciones pendientes",
      value: verificacionesPendientes ?? 0,
      color: "text-amber-600",
      bg: "bg-amber-50",
      href: "/admin/usuarios?verificacion=pendiente",
    },
  ];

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
      <h1 className="text-2xl font-bold text-verde-oscuro mb-6">Dashboard</h1>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className={`${stat.bg} rounded-2xl p-5 hover:shadow-md transition`}
          >
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent registrations */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-verde-oscuro">
            Registros recientes
          </h2>
          <Link
            href="/admin/usuarios"
            className="text-sm text-verde-agrored hover:underline"
          >
            Ver todos
          </Link>
        </div>

        {registrosRecientes && registrosRecientes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="pb-3 font-medium">Nombre</th>
                  <th className="pb-3 font-medium">Tipo</th>
                  <th className="pb-3 font-medium hidden sm:table-cell">
                    Región
                  </th>
                  <th className="pb-3 font-medium">Verificación</th>
                  <th className="pb-3 font-medium hidden md:table-cell">
                    Fecha
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {registrosRecientes.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="py-3">
                      <Link
                        href={`/admin/usuarios/${user.id}`}
                        className="text-verde-agrored hover:underline font-medium"
                      >
                        {user.nombre}
                      </Link>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </td>
                    <td className="py-3 space-x-1">
                      {user.es_productor && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-verde-claro/10 text-verde-agrored">
                          🌾 Productor
                        </span>
                      )}
                      {user.es_comprador && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-tierra-claro/10 text-tierra">
                          🏪 Comprador
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-gray-600 hidden sm:table-cell">
                      {user.region || "—"}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${verificacionBadge(
                          user.verificacion_identidad
                        )}`}
                      >
                        {user.verificacion_identidad}
                      </span>
                    </td>
                    <td className="py-3 text-gray-400 text-xs hidden md:table-cell">
                      {new Date(user.created_at).toLocaleDateString("es-CL")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">
            No hay usuarios registrados aún
          </p>
        )}
      </div>
    </div>
  );
}
