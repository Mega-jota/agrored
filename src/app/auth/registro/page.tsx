"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  REGIONES_CHILE,
  TIPOS_COMPRADOR,
  type TipoUsuario,
  type TipoComprador,
} from "@/types/database";
import { COMUNAS_POR_REGION } from "@/data/comunas-chile";

function RegistroForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const supabase = createClient();

  const [tipo, setTipo] = useState<TipoUsuario>(
    (searchParams.get("tipo") as TipoUsuario) || "productor"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [cultivos, setCultivos] = useState<{ id: number; nombre: string; categoria: string }[]>([]);

  const [form, setForm] = useState({
    email: "",
    password: "",
    nombre: "",
    rut: "",
    telefono: "",
    region: "",
    comuna: "",
    nombre_predio: "",
    cultivos_principales: [] as string[],
    empresa: "",
    tipo_comprador: "supermercado" as TipoComprador,
  });

  useEffect(() => {
    supabase
      .from("cultivos")
      .select("id, nombre, categoria")
      .order("categoria")
      .order("nombre")
      .then(({ data }) => {
        if (data) setCultivos(data);
      });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "region") {
      setForm({ ...form, region: value, comuna: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleCultivoToggle = (nombre: string) => {
    setForm((prev) => ({
      ...prev,
      cultivos_principales: prev.cultivos_principales.includes(nombre)
        ? prev.cultivos_principales.filter((c) => c !== nombre)
        : [...prev.cultivos_principales, nombre],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            tipo,
            nombre: form.nombre,
            rut: form.rut,
            telefono: form.telefono,
            region: form.region,
            comuna: form.comuna,
            ...(tipo === "productor"
              ? { nombre_predio: form.nombre_predio, cultivos_principales: form.cultivos_principales }
              : { empresa: form.empresa, tipo_comprador: form.tipo_comprador }),
          },
        },
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      if (!authData.user) {
        setError("Error al crear cuenta");
        return;
      }

      if (!authData.session) {
        setSuccess(true);
        return;
      }

      router.push("/panel");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none transition";

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4">
        <span className="text-5xl block mb-4">📧</span>
        <h2 className="text-2xl font-bold text-verde-oscuro mb-3">
          Revisa tu email
        </h2>
        <p className="text-gray-600 mb-6">
          Te enviamos un enlace de confirmación a <strong>{form.email}</strong>.
          Haz clic en el enlace para activar tu cuenta.
        </p>
        <a
          href="/auth/login"
          className="text-verde-agrored font-medium hover:underline"
        >
          Ir a iniciar sesión
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-verde-oscuro text-center mb-2">
        Únete a AGrored
      </h1>
      <p className="text-center text-gray-600 mb-8">
        Crea tu cuenta y comienza a conectar
      </p>

      {/* Selector de tipo */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setTipo("productor")}
          className={`flex-1 py-4 rounded-xl font-semibold text-lg transition ${
            tipo === "productor"
              ? "bg-verde-agrored text-white shadow-lg"
              : "bg-white text-gray-600 border border-gray-200 hover:border-verde-claro"
          }`}
        >
          🌾 Soy Productor
        </button>
        <button
          onClick={() => setTipo("comprador")}
          className={`flex-1 py-4 rounded-xl font-semibold text-lg transition ${
            tipo === "comprador"
              ? "bg-tierra text-white shadow-lg"
              : "bg-white text-gray-600 border border-gray-200 hover:border-tierra-claro"
          }`}
        >
          🏪 Soy Comprador
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm space-y-5">
        <h2 className="text-xl font-bold text-verde-oscuro">
          Datos de acceso
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Contraseña
          </label>
          <input
            type="password"
            name="password"
            required
            minLength={6}
            value={form.password}
            onChange={handleChange}
            className={inputClass}
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <hr className="my-6" />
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
              RUT
            </label>
            <input
              type="text"
              name="rut"
              required
              value={form.rut}
              onChange={handleChange}
              className={inputClass}
              placeholder="12.345.678-9"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <option value="">Selecciona región</option>
              {REGIONES_CHILE.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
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

        {tipo === "productor" && (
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
                required
                value={form.nombre_predio}
                onChange={handleChange}
                className={inputClass}
                placeholder="Ej: Fundo Los Aromos"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cultivos principales
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {cultivos.map((c) => (
                  <label
                    key={c.id}
                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition text-sm ${
                      form.cultivos_principales.includes(c.nombre)
                        ? "bg-verde-claro/10 text-verde-oscuro"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={form.cultivos_principales.includes(c.nombre)}
                      onChange={() => handleCultivoToggle(c.nombre)}
                      className="accent-verde-claro"
                    />
                    {c.nombre}
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {tipo === "comprador" && (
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
                required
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
                required
                value={form.tipo_comprador}
                onChange={handleChange}
                className={inputClass}
              >
                {TIPOS_COMPRADOR.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded-xl text-white font-semibold text-lg transition ${
            tipo === "productor"
              ? "bg-verde-agrored hover:bg-verde-oscuro"
              : "bg-tierra hover:bg-tierra-claro"
          } disabled:opacity-50`}
        >
          {loading ? "Creando cuenta..." : "Crear mi cuenta"}
        </button>

        <p className="text-center text-sm text-gray-500">
          ¿Ya tienes cuenta?{" "}
          <a
            href="/auth/login"
            className="text-verde-agrored font-medium hover:underline"
          >
            Inicia sesión
          </a>
        </p>
      </form>
    </div>
  );
}

export default function RegistroPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gris-campo py-12">
        <Suspense
          fallback={
            <div className="text-center py-16 text-gray-500">Cargando...</div>
          }
        >
          <RegistroForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
