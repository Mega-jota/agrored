"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import CultivoForm from "@/components/admin/CultivoForm";
import CultivoDeleteButton from "@/components/admin/CultivoDeleteButton";

interface Cultivo {
  id: number;
  nombre: string;
  categoria: string;
}

export default function AdminCultivos() {
  const router = useRouter();
  const supabase = createClient();
  const [cultivos, setCultivos] = useState<Cultivo[]>([]);
  const [buscar, setBuscar] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Cultivo | undefined>();
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/login");
        return;
      }
      const { data: perfil } = await supabase
        .from("perfiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();
      if (!perfil?.is_admin) {
        router.push("/");
        return;
      }
      setAuthChecked(true);
    })();
  }, []);

  const fetchCultivos = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from("cultivos")
      .select("id, nombre, categoria")
      .order("categoria")
      .order("nombre");

    if (buscar) {
      query = query.ilike("nombre", `%${buscar}%`);
    }

    const { data } = await query;
    setCultivos(data || []);
    setLoading(false);
  }, [buscar]);

  useEffect(() => {
    if (authChecked) fetchCultivos();
  }, [authChecked, fetchCultivos]);

  if (!authChecked) {
    return (
      <div className="text-center py-16 text-gray-500">Cargando...</div>
    );
  }

  const grouped = cultivos.reduce<Record<string, Cultivo[]>>((acc, c) => {
    if (!acc[c.categoria]) acc[c.categoria] = [];
    acc[c.categoria].push(c);
    return acc;
  }, {});

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-verde-oscuro">
          Catálogo de Cultivos
        </h1>
        <button
          onClick={() => {
            setEditing(undefined);
            setShowForm(true);
          }}
          className="px-4 py-2 bg-verde-agrored text-white text-sm rounded-lg hover:bg-verde-oscuro transition"
        >
          + Agregar cultivo
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
            placeholder="Buscar cultivo..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
          />
          <button
            onClick={fetchCultivos}
            className="px-4 py-2 bg-verde-agrored text-white text-sm rounded-lg hover:bg-verde-oscuro transition"
          >
            Buscar
          </button>
        </div>
      </div>

      {/* Cultivos by category */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Cargando...</div>
      ) : Object.keys(grouped).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(grouped)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([categoria, items]) => (
              <div
                key={categoria}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="px-5 py-3 bg-gray-50 border-b">
                  <h2 className="font-semibold text-verde-oscuro text-sm">
                    {categoria}{" "}
                    <span className="text-gray-400 font-normal">
                      ({items.length})
                    </span>
                  </h2>
                </div>
                <div className="divide-y">
                  {items.map((cultivo) => (
                    <div
                      key={cultivo.id}
                      className="px-5 py-3 flex items-center justify-between hover:bg-gray-50"
                    >
                      <span className="text-sm">{cultivo.nombre}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            setEditing(cultivo);
                            setShowForm(true);
                          }}
                          className="text-xs text-verde-agrored hover:underline"
                        >
                          Editar
                        </button>
                        <CultivoDeleteButton
                          cultivoId={cultivo.id}
                          cultivoNombre={cultivo.nombre}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 shadow-sm text-center text-gray-400">
          No se encontraron cultivos
        </div>
      )}

      {/* Modal form */}
      {showForm && (
        <CultivoForm
          cultivo={editing}
          onClose={() => {
            setShowForm(false);
            setEditing(undefined);
            fetchCultivos();
          }}
        />
      )}
    </div>
  );
}
