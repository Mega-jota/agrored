"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { REGIONES_CHILE } from "@/types/database";
import { COMUNAS_POR_REGION } from "@/data/comunas-chile";

export default function NuevaOfertaPage() {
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
    variedad: "",
    cantidad: "",
    unidad: "kg",
    precio_por_unidad: "",
    region: "",
    comuna: "",
    fecha_disponibilidad: "",
    descripcion: "",
  });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login"); return; }
      const { data: perfil } = await supabase
        .from("perfiles")
        .select("es_productor")
        .eq("id", user.id)
        .single();
      if (!perfil?.es_productor) { router.push("/panel"); return; }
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

      const { error } = await supabase.from("ofertas").insert({
        productor_id: user.id,
        cultivo_id: parseInt(form.cultivo_id),
        variedad: form.variedad || null,
        cantidad: parseFloat(form.cantidad),
        unidad: form.unidad,
        precio_por_unidad: form.precio_por_unidad
          ? parseFloat(form.precio_por_unidad)
          : null,
        region: form.region,
        comuna: form.comuna || null,
        fecha_disponibilidad: form.fecha_disponibilidad,
        descripcion: form.descripcion || null,
      });

      if (error) {
        setError("Error al publicar oferta: " + error.message);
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
    const { name, value } = e.target;
    if (name === "region") {
      setForm({ ...form, region: value, comuna: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none";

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
            Publicar Oferta
          </h1>
          <p className="text-gray-600 mb-8">
            Muestra tu producción a cientos de compradores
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
                Producto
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Variedad (opcional)
              </label>
              <input
                type="text"
                name="variedad"
                value={form.variedad}
                onChange={handleChange}
                className={inputClass}
                placeholder="Ej: Thompson Seedless, Fuji, etc."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cantidad disponible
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
                Precio por unidad (opcional, en CLP)
              </label>
              <input
                type="number"
                name="precio_por_unidad"
                min="0"
                value={form.precio_por_unidad}
                onChange={handleChange}
                className={inputClass}
                placeholder="Dejar vacío para negociar"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Región
                </label>
                <select
                  name="region"
                  required
                  value={form.region}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Selecciona</option>
                  {REGIONES_CHILE.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Comuna
                </label>
                <select
                  name="comuna"
                  value={form.comuna}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={!form.region}
                >
                  <option value="">{form.region ? "Selecciona comuna" : "Selecciona región primero"}</option>
                  {form.region &&
                    (COMUNAS_POR_REGION[form.region] || []).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de disponibilidad
              </label>
              <input
                type="date"
                name="fecha_disponibilidad"
                required
                value={form.fecha_disponibilidad}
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
                placeholder="Describe tu producto, condiciones de venta, etc."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-verde-agrored text-white rounded-xl font-semibold text-lg hover:bg-verde-oscuro transition disabled:opacity-50"
            >
              {loading ? "Publicando..." : "Publicar oferta"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
