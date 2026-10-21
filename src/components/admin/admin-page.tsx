import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth/admin";

export async function AdminPage({children}:{children:ReactNode}) {
  const admin=await requireAdmin();
  return <AdminShell identity={admin}>{children}</AdminShell>;
}
