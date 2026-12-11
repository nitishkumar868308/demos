
"use client";

import { Suspense, type ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import SalonClientSidebar from "./salon-client-sidebar";
import SalonClientHeader from "./salon-client-header";
import { getCurrentClient } from "@/lib/salon/client-portal";

function SalonClientShellContent({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();

    const [ready, setReady] = useState(false);
    const [authenticated, setAuthenticated] = useState(false);

    const isAuthPage =
        pathname === "/salon/client/login" ||
        pathname === "/salon/client/signup";

    useEffect(() => {
        const user = getCurrentClient();

        if (!user && !isAuthPage) {
            router.replace("/salon/client/login");
            return;
        }

        if (user && isAuthPage) {
            router.replace("/salon/client");
            return;
        }

        setAuthenticated(Boolean(user));
        setReady(true);
    }, [pathname, router, isAuthPage]);

    if (!ready) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#11100F] text-[#EDE5DA]">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-[#B98B62] border-t-transparent" />
                    <p className="text-sm text-[#A9A096]">
                        Preparing your salon space...
                    </p>
                </div>
            </div>
        );
    }

    if (isAuthPage) return <>{children}</>;

    if (!authenticated) return null;

    return (
        <div className="min-h-screen bg-[#11100F] text-[#F4EEE6] lg:flex">
            <SalonClientSidebar />

            <div className="min-w-0 flex-1">
                <SalonClientHeader />

                <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-9 lg:py-9">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function SalonClientShell({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#11100F] text-[#EDE5DA]">
                    <div className="text-center">
                        <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-[#B98B62] border-t-transparent" />
                        <p className="text-sm text-[#A9A096]">
                            Preparing your salon space...
                        </p>
                    </div>
                </div>
            }
        >
            <SalonClientShellContent>
                {children}
            </SalonClientShellContent>
        </Suspense>
    );
}
