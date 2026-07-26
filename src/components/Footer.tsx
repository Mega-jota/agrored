import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-verde-oscuro text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌱</span>
              <span className="text-xl font-bold">
                AGro<span className="text-verde-claro">red</span>
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              Conectamos el campo chileno con el mundo. Directo. Sin
              intermediarios.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Plataforma</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/ofertas" className="hover:text-white transition">
                  Ofertas
                </Link>
              </li>
              <li>
                <Link
                  href="/necesidades"
                  className="hover:text-white transition"
                >
                  Necesidades
                </Link>
              </li>
              <li>
                <Link
                  href="/como-funciona"
                  className="hover:text-white transition"
                >
                  Cómo funciona
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Empresa</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/contacto" className="hover:text-white transition">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Términos y condiciones
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Política de privacidad
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Contacto</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>contacto@agrored.cl</li>
              <li>Santiago, Chile</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} AGrored. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
