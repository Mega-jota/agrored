"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <span className="text-xl font-bold text-verde-agrored">
              AGro<span className="text-verde-claro">red</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/ofertas"
              className="text-gray-600 hover:text-verde-agrored transition"
            >
              Ofertas
            </Link>
            <Link
              href="/necesidades"
              className="text-gray-600 hover:text-verde-agrored transition"
            >
              Necesidades
            </Link>
            <Link
              href="/como-funciona"
              className="text-gray-600 hover:text-verde-agrored transition"
            >
              Cómo funciona
            </Link>
            {user ? (
              <Link
                href="/panel"
                className="bg-verde-agrored text-white px-4 py-2 rounded-lg hover:bg-verde-oscuro transition"
              >
                Mi Panel
              </Link>
            ) : (
              <div className="flex gap-3">
                <Link
                  href="/auth/login"
                  className="text-verde-agrored border border-verde-agrored px-4 py-2 rounded-lg hover:bg-verde-agrored hover:text-white transition"
                >
                  Ingresar
                </Link>
                <Link
                  href="/auth/registro"
                  className="bg-verde-agrored text-white px-4 py-2 rounded-lg hover:bg-verde-oscuro transition"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            aria-label="Menú"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/ofertas"
              className="block py-2 text-gray-600"
              onClick={() => setMenuOpen(false)}
            >
              Ofertas
            </Link>
            <Link
              href="/necesidades"
              className="block py-2 text-gray-600"
              onClick={() => setMenuOpen(false)}
            >
              Necesidades
            </Link>
            <Link
              href="/como-funciona"
              className="block py-2 text-gray-600"
              onClick={() => setMenuOpen(false)}
            >
              Cómo funciona
            </Link>
            {user ? (
              <Link
                href="/panel"
                className="block bg-verde-agrored text-white text-center py-2 rounded-lg"
                onClick={() => setMenuOpen(false)}
              >
                Mi Panel
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="block text-center border border-verde-agrored text-verde-agrored py-2 rounded-lg"
                  onClick={() => setMenuOpen(false)}
                >
                  Ingresar
                </Link>
                <Link
                  href="/auth/registro"
                  className="block text-center bg-verde-agrored text-white py-2 rounded-lg"
                  onClick={() => setMenuOpen(false)}
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
