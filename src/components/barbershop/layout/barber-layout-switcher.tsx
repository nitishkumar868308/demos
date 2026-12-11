"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { BarberShell } from "./barber-shell";

export function BarberLayoutSwitcher({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();

    const isWorkspace =
        pathname.startsWith("/barbershop/client") ||
        pathname.startsWith("/barbershop/admin");

    if (isWorkspace) {
        return <>{children}</>;
    }

    return <BarberShell>{children}</BarberShell>;
}