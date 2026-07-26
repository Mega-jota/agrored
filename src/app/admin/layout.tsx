import { requireAdmin } from "@/lib/admin";
import AdminSidebar from "@/components/AdminSidebar";

export const metadata = {
  title: "Admin - AGrored",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { supabase, user } = await requireAdmin();

  const { data: perfil } = await supabase
    .from("perfiles")
    .select("nombre, email")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-gris-campo">
      <AdminSidebar adminName={perfil?.nombre || perfil?.email || "Admin"} />

      {/* Main content */}
      <div className="md:ml-64">
        <main className="p-6 pb-24 md:pb-6">{children}</main>
      </div>
    </div>
  );
}
