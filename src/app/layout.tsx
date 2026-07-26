import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AGrored - Conectamos el campo chileno",
  description:
    "La primera plataforma chilena que conecta productores agrícolas con compradores. Directo, transparente y confiable.",
  keywords: [
    "agricultura",
    "chile",
    "productores",
    "compradores",
    "agro",
    "marketplace",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
