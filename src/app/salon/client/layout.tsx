import type { ReactNode } from "react";
import SalonClientShell from "@/components/salon/client/salon-client-shell";

export default function SalonClientLayout({
    children,
}: {
    children: ReactNode;
}) {
    return <SalonClientShell>{children}</SalonClientShell>;
}