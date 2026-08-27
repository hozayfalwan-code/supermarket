import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminSidebar from "@/components/admin/admin-sidebar";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // جلب اسم المتجر للوحة
  let storeName = "Admin Panel";
  const { data } = await supabase.from("settings").select("*").eq("id", 1).single();
  if (data?.store_name_ar) storeName = data.store_name_ar;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar storeName={storeName} />
      <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
    </div>
  );
}
