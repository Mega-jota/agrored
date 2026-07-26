"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/usuarios", label: "Usuarios", icon: "👥" },
  { href: "/admin/ofertas", label: "Ofertas", icon: "🌾" },
  { href: "/admin/necesidades", label: "Necesidades", icon: "🛒" },
  { href: "/admin/cultivos", label: "Cultivos", icon: "🌱" },
  { href: "/admin/contactos", label: "Contactos", icon: "📨" },
];

export default function AdminSidebar({ adminName }: { adminName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-verde-oscuro">
        <div className="flex flex-col flex-1 overflow-y-auto">
          <div className="px-6 py-6 border-b border-white/10">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🌿</span>
              <span className="text-xl font-bold text-white">
                AGro<span className="text-verde-claro">red</span>
              </span>
            </Link>
            <span className="inline-block mt-2 px-2 py-0.5 bg-verde-claro/20 text-verde-claro text-xs font-medium rounded-full">
              Admin
            </span>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-4 py-4 border-t border-white/10">
            <p className="text-xs text-white/40 mb-2 truncate">{adminName}</p>
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden bg-verde-oscuro px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌿</span>
          <span className="text-lg font-bold text-white">
            AGro<span className="text-verde-claro">red</span>
          </span>
          <span className="px-2 py-0.5 bg-verde-claro/20 text-verde-claro text-xs font-medium rounded-full">
            Admin
          </span>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-verde-oscuro border-t border-white/10 z-50">
        <nav className="flex justify-around py-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 text-xs transition ${
                isActive(item.href)
                  ? "text-verde-claro"
                  : "text-white/50 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
