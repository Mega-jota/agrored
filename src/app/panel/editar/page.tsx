"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { REGIONES_CHILE, TIPOS_COMPRADOR, type TipoComprador } from "@/types/database";
import { COMUNAS_POR_REGION } from "@/data/comunas-chile";

export default function EditarPerfilPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isProductor, setIsProductor] = useState(false);
  const [isComprador, setIsComprador] = useState(false);

  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    region: "",
    comuna: "",
    nombre_predio: "",
    empresa: "",
    tipo_comprador: "otro" as TipoComprador,
  });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login"); return; }

      const { data: perfil } = await supabase
        .from("perfiles")
        .select("*")
        .eq("id", user.id)
        .single();
      if (!perfil) { router.push("/auth/registro"); return; }

      setIsProductor(perfil.es_productor);
      setIsComprador(perfil.es_comprador);

      setForm({
        nombre: perfil.nombre || "",
        telefono: perfil.telefono || "",
        region: perfil.region || "",
        comuna: perfil.comuna || "",
        nombre_predio: "",
        empresa: "",
        tipo_comprador: "otro",
      });

      if (perfil.es_productor) {
        const { data: prod } = await supabase
          .from("productores")
          .select("nombre_predio")
          .eq("id", user.id)
          .single();
        if (prod) setForm((f) => ({ ...f, nombre_predio: prod.nombre_predio || "" }));
      }

      if (perfil.es_comprador) {
        const { data: comp } = await supabase
          .from("compradores")
          .select("empresa, tipo")
          .eq("id", user.id)
          .single();
        if (comp) setForm((f) => ({ ...f, empresa: comp.empresa || "", tipo_comprador: comp.tipo }));
      }

      setLoading(false);
    })();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "region") {
      setForm({ ...form, region: value, comuna: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login"); return; }

      const { error: perfilError } = await supabase
        .from("perfiles")
        .update({
          nombre: form.nombre,
          telefono: form.telefono,
          region: form.region || null,
          comuna: form.comuna || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (perfilError) {
        setError("Error al guardar: " + perfilError.message);
        return;
      }

      if (isProductor) {
        await supabase
          .from("productores")
          .update({ nombre_predio: form.nombre_predio })
          .eq("id", user.id);
      }

      if (isComprador) {
        await supabase
          .from("compradores")
          .update({ empresa: form.empresa, tipo: form.tipo_comprador })
          .eq("id", user.id);
      }

      setSuccess(true);
      setTimeout(() => router.push("/panel"), 1500);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none transition";

  if (loading) {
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
            Editar mi perfil
          </h1>
          <p className="text-gray-600 mb-8">
            Actualiza tus datos personales
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
              Perfil actualizado correctamente. Redirigiendo...
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-bold text-verde-oscuro">
              Datos personales
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre completo
                </label>
                <input
                  type="text"
                  name="nombre"
                  required
                  value={form.nombre}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="telefono"
                  required
                  value={form.telefono}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+56 9 1234 5678"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Región
                </label>
                <select
                  name="region"
                  value={form.region}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Selecciona región</option>
                  {REGIONES_CHILE.map((r) => (
                    <option key={r} value={r}>{r}</option>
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
                      <option key={c} value={c}>{c}</option>
                    ))}
                </select>
              </div>
            </div>

            {isProductor && (
              <>
                <hr className="my-6" />
                <h2 className="text-xl font-bold text-verde-oscuro">
                  Datos del predio
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre del predio
                  </label>
                  <input
                    type="text"
                    name="nombre_predio"
                    value={form.nombre_predio}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {isComprador && (
              <>
                <hr className="my-6" />
                <h2 className="text-xl font-bold text-verde-oscuro">
                  Datos de la empresa
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre de la empresa
                  </label>
                  <input
                    type="text"
                    name="empresa"
                    value={form.empresa}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tipo de comprador
                  </label>
                  <select
                    name="tipo_comprador"
                    value={form.tipo_comprador}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {TIPOS_COMPRADOR.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-3 bg-verde-agrored text-white rounded-xl font-semibold hover:bg-verde-oscuro transition disabled:opacity-50"
              >
                {saving ? "Guardando..." : "Guardar cambios"}
              </button>
              <button
                type="button"
                onClick={() => router.push("/panel")}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 transition"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
