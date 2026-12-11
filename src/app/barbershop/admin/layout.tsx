import AdminShell from "@/components/barbershop/admin/admin-shell";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <AdminShell>{children}</AdminShell>;
}