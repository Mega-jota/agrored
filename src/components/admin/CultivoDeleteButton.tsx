"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Props {
  cultivoId: number;
  cultivoNombre: string;
}

export default function CultivoDeleteButton({
  cultivoId,
  cultivoNombre,
}: Props) {
  const router = useRouter();
  const supabase = createClient();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    setError("");

    try {
      const [{ count: ofertasCount }, { count: necesidadesCount }] =
        await Promise.all([
          supabase
            .from("ofertas")
            .select("*", { count: "exact", head: true })
            .eq("cultivo_id", cultivoId),
          supabase
            .from("necesidades")
            .select("*", { count: "exact", head: true })
            .eq("cultivo_id", cultivoId),
        ]);

      const total = (ofertasCount || 0) + (necesidadesCount || 0);
      if (total > 0) {
        setError(
          `No se puede eliminar: tiene ${ofertasCount} ofertas y ${necesidadesCount} necesidades asociadas`
        );
        setConfirming(false);
        return;
      }

      const { error: deleteError } = await supabase
        .from("cultivos")
        .delete()
        .eq("id", cultivoId);

      if (deleteError) {
        setError(deleteError.message);
        return;
      }

      router.refresh();
    } finally {
      setLoading(false);
      setConfirming(false);
    }
  };

  if (error) {
    return (
      <div className="text-xs text-red-600">
        {error}
        <button
          onClick={() => setError("")}
          className="ml-2 underline text-gray-500"
        >
          OK
        </button>
      </div>
    );
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">
          ¿Eliminar &ldquo;{cultivoNombre}&rdquo;?
        </span>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 disabled:opacity-50"
        >
          {loading ? "..." : "Sí"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700"
        >
          No
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-xs text-red-500 hover:text-red-700 transition"
    >
      Eliminar
    </button>
  );
}
