"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { REGIONES_CHILE } from "@/types/database";

export default function NuevaNecesidadPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [error, setError] = useState("");
  const [cultivos, setCultivos] = useState<
    { id: number; nombre: string; categoria: string }[]
  >([]);

  const [form, setForm] = useState({
    cultivo_id: "",
    cantidad: "",
    unidad: "kg",
    region_preferencia: "",
    fecha_limite: "",
    descripcion: "",
  });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login"); return; }
      const { data: perfil } = await supabase
        .from("perfiles")
        .select("es_comprador")
        .eq("id", user.id)
        .single();
      if (!perfil?.es_comprador) { router.push("/panel"); return; }
      setAuthChecked(true);
    })();
    supabase
      .from("cultivos")
      .select("id, nombre, categoria")
      .order("categoria")
      .order("nombre")
      .then(({ data }) => {
        if (data) setCultivos(data);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setError("Tu sesión expiró. Por favor inicia sesión nuevamente.");
        router.push("/auth/login");
        return;
      }

      const { error } = await supabase.from("necesidades").insert({
        comprador_id: user.id,
        cultivo_id: parseInt(form.cultivo_id),
        cantidad: parseFloat(form.cantidad),
        unidad: form.unidad,
        region_preferencia: form.region_preferencia || null,
        fecha_limite: form.fecha_limite,
        descripcion: form.descripcion || null,
      });

      if (error) {
        setError("Error al publicar necesidad: " + error.message);
        return;
      }

      router.push("/panel");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-claro focus:border-transparent outline-none";

  const categorias = [...new Set(cultivos.map((c) => c.categoria))];

  if (!authChecked) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-gris-campo flex items-center justify-center">
          <p className="text-gray-500">Cargando...</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gris-campo py-12">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-verde-oscuro mb-2">
            Publicar Necesidad
          </h1>
          <p className="text-gray-600 mb-8">
            Publica lo que necesitas y los productores te contactarán
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8 shadow-sm space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Producto buscado
              </label>
              <select
                name="cultivo_id"
                required
                value={form.cultivo_id}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecciona un producto</option>
                {categorias.map((cat) => (
                  <optgroup key={cat} label={cat}>
                    {cultivos
                      .filter((c) => c.categoria === cat)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nombre}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cantidad deseada
                </label>
                <input
                  type="number"
                  name="cantidad"
                  required
                  min="0"
                  step="0.1"
                  value={form.cantidad}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unidad
                </label>
                <select
                  name="unidad"
                  value={form.unidad}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="kg">Kilos</option>
                  <option value="ton">Toneladas</option>
                  <option value="cajas">Cajas</option>
                  <option value="unidades">Unidades</option>
                  <option value="bandejas">Bandejas</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Región de preferencia
              </label>
              <select
                name="region_preferencia"
                value={form.region_preferencia}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Sin preferencia</option>
                {REGIONES_CHILE.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha límite
              </label>
              <input
                type="date"
                name="fecha_limite"
                required
                value={form.fecha_limite}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                name="descripcion"
                rows={3}
                value={form.descripcion}
                onChange={handleChange}
                className={inputClass}
                placeholder="Describe lo que necesitas, condiciones de compra, etc."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-tierra text-white rounded-xl font-semibold text-lg hover:bg-tierra-claro transition disabled:opacity-50"
            >
              {loading ? "Publicando..." : "Publicar necesidad"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
