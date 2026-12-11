
"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SalonShell } from "@/components/salon/layout/salon-shell";

function SalonLayoutContent({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    const isSeparateWorkspace =
        pathname.startsWith("/salon/client") ||
        pathname.startsWith("/salon/admin");

    if (isSeparateWorkspace) {
        return <>{children}</>;
    }

    return <SalonShell>{children}</SalonShell>;
}

export default function SalonLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#171513]">
                    {children}
                </div>
            }
        >
            <SalonLayoutContent>{children}</SalonLayoutContent>
        </Suspense>
    );
}
