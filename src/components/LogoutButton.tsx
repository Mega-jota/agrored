"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="border border-gray-300 text-gray-600 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition"
    >
      Cerrar sesión
    </button>
  );
}
