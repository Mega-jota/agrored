"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { EstadoPublicacion } from "@/types/database";

interface Props {
  id: string;
  table: "ofertas" | "necesidades";
  currentEstado: EstadoPublicacion;
}

export default function EstadoPublicacionSelect({
  id,
  table,
  currentEstado,
}: Props) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevoEstado = e.target.value as EstadoPublicacion;
    if (nuevoEstado === currentEstado) return;

    setLoading(true);
    try {
      await supabase
        .from(table)
        .update({ estado: nuevoEstado })
        .eq("id", id);
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  const bgColor: Record<string, string> = {
    activa: "border-green-300 text-green-700",
    cerrada: "border-gray-300 text-gray-700",
    expirada: "border-red-300 text-red-700",
  };

  return (
    <select
      value={currentEstado}
      onChange={handleChange}
      disabled={loading}
      className={`px-2 py-1 border rounded-lg text-xs font-medium outline-none transition disabled:opacity-50 ${
        bgColor[currentEstado] || "border-gray-300"
      }`}
    >
      <option value="activa">Activa</option>
      <option value="cerrada">Cerrada</option>
      <option value="expirada">Expirada</option>
    </select>
  );
}
