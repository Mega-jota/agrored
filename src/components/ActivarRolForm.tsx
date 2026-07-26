"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { TIPOS_COMPRADOR } from "@/types/database";

export default function ActivarRolForm({
  userId,
  rolFaltante,
}: {
  userId: string;
  rolFaltante: "productor" | "comprador";
}) {
  const router = useRouter();
  const supabase = createClient();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [nombrePredio, setNombrePredio] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [tipoComprador, setTipoComprador] = useState("otro");

  const handleActivar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (rolFaltante === "productor") {
        const { error: insertError } = await supabase
          .from("productores")
          .insert({ id: userId, nombre_predio: nombrePredio || "" });
        if (insertError) {
          setError(insertError.message);
          return;
        }
      } else {
        const { error: insertError } = await supabase
          .from("compradores")
          .insert({ id: userId, empresa: empresa || "", tipo: tipoComprador });
        if (insertError) {
          setError(insertError.message);
          return;
        }
      }

      const field = rolFaltante === "productor" ? "es_productor" : "es_comprador";
      const { error: updateError } = await supabase
        .from("perfiles")
        .update({ [field]: true })
        .eq("id", userId);

      if (updateError) {
        setError(updateError.message);
        return;
      }

      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className={`w-full py-3 rounded-xl font-medium text-sm border-2 border-dashed transition ${
          rolFaltante === "productor"
            ? "border-verde-claro text-verde-agrored hover:bg-verde-claro/5"
            : "border-tierra-claro text-tierra hover:bg-tierra-claro/5"
        }`}
      >
        {rolFaltante === "productor"
          ? "🌾 Activar rol de Productor"
          : "🏪 Activar rol de Comprador"}
      </button>
    );
  }

  return (
    <form onSubmit={handleActivar} className="border-2 border-dashed rounded-xl p-4 space-y-3">
      <h3 className="font-medium text-sm text-verde-oscuro">
        {rolFaltante === "productor"
          ? "Activar rol de Productor"
          : "Activar rol de Comprador"}
      </h3>

      {error && (
        <p className="text-red-600 text-xs">{error}</p>
      )}

      {rolFaltante === "productor" ? (
        <div>
          <label className="block text-xs text-gray-500 mb-1">
            Nombre del predio (opcional)
          </label>
          <input
            type="text"
            value={nombrePredio}
            onChange={(e) => setNombrePredio(e.target.value)}
            placeholder="Ej: Fundo Los Aromos"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
          />
        </div>
      ) : (
        <>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Nombre de empresa (opcional)
            </label>
            <input
              type="text"
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-tierra-claro focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Tipo de comprador
            </label>
            <select
              value={tipoComprador}
              onChange={(e) => setTipoComprador(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-tierra-claro focus:border-transparent outline-none"
            >
              {TIPOS_COMPRADOR.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className={`flex-1 py-2 rounded-lg text-white text-sm font-medium transition disabled:opacity-50 ${
            rolFaltante === "productor"
              ? "bg-verde-agrored hover:bg-verde-oscuro"
              : "bg-tierra hover:bg-tierra-claro"
          }`}
        >
          {loading ? "Activando..." : "Activar"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
