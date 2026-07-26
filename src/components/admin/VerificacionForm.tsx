"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { EstadoVerificacion } from "@/types/database";

interface Props {
  userId: string;
  currentEstado: EstadoVerificacion;
  tipo: "identidad" | "predio";
}

export default function VerificacionForm({
  userId,
  currentEstado,
  tipo,
}: Props) {
  const router = useRouter();
  const supabase = createClient();
  const [estado, setEstado] = useState<EstadoVerificacion>(currentEstado);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === currentEstado) return;
    setLoading(true);
    setMessage("");

    try {
      const table = tipo === "identidad" ? "perfiles" : "productores";
      const field =
        tipo === "identidad"
          ? "verificacion_identidad"
          : "verificacion_predio";

      const { error } = await supabase
        .from(table)
        .update({ [field]: estado })
        .eq("id", userId);

      if (error) {
        setMessage("Error al actualizar: " + error.message);
        return;
      }

      setMessage("Actualizado correctamente");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  const label =
    tipo === "identidad" ? "Verificación de identidad" : "Verificación de predio";

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-3">
      <div className="flex-1">
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {label}
        </label>
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value as EstadoVerificacion)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
        >
          <option value="pendiente">Pendiente</option>
          <option value="verificado">Verificado</option>
          <option value="rechazado">Rechazado</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading || estado === currentEstado}
        className="px-4 py-2 bg-verde-agrored text-white text-sm rounded-lg hover:bg-verde-oscuro transition disabled:opacity-50"
      >
        {loading ? "Guardando..." : "Guardar"}
      </button>
      {message && (
        <span
          className={`text-xs ${
            message.startsWith("Error") ? "text-red-600" : "text-green-600"
          }`}
        >
          {message}
        </span>
      )}
    </form>
  );
}
