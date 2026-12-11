import type { ReactNode } from "react";
import AdminShell from "@/components/salon/admin/admin-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return <AdminShell>{children}</AdminShell>;
}