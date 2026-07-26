"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Props {
  cultivo?: { id: number; nombre: string; categoria: string };
  onClose: () => void;
}

const CATEGORIAS = [
  "Frutas",
  "Hortalizas",
  "Cereales y granos",
  "Legumbres",
  "Tubérculos y raíces",
  "Hierbas y especias",
  "Flores",
  "Frutos secos",
  "Otro",
];

export default function CultivoForm({ cultivo, onClose }: Props) {
  const router = useRouter();
  const supabase = createClient();
  const [nombre, setNombre] = useState(cultivo?.nombre || "");
  const [categoria, setCategoria] = useState(cultivo?.categoria || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEditing = !!cultivo;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !categoria.trim()) return;

    setLoading(true);
    setError("");

    try {
      if (isEditing) {
        const { error: err } = await supabase
          .from("cultivos")
          .update({ nombre: nombre.trim(), categoria: categoria.trim() })
          .eq("id", cultivo.id);
        if (err) {
          setError(err.message);
          return;
        }
      } else {
        const { error: err } = await supabase
          .from("cultivos")
          .insert({ nombre: nombre.trim(), categoria: categoria.trim() });
        if (err) {
          setError(err.message);
          return;
        }
      }

      router.refresh();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-bold text-verde-oscuro mb-4">
          {isEditing ? "Editar cultivo" : "Agregar cultivo"}
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
              placeholder="Ej: Tomate cherry"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-verde-claro focus:border-transparent outline-none"
            >
              <option value="">Seleccionar categoría</option>
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2 bg-verde-agrored text-white text-sm rounded-lg hover:bg-verde-oscuro transition disabled:opacity-50"
            >
              {loading
                ? "Guardando..."
                : isEditing
                ? "Guardar cambios"
                : "Agregar"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg transition"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
