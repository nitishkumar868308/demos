
import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SpaClientPortal } from "@/components/spa/client-portal";

export const metadata: Metadata = {
    title: "Client Portal | AURELLE SPA",
    description:
        "Manage your AURELLE SPA appointments and personal account.",
};

async function SpaClientPageContent({
    params,
}: {
    params: Promise<{ business: string }>;
}) {
    const { business } = await params;

    if (business !== "spa") {
        notFound();
    }

    return <SpaClientPortal />;
}

export default function SpaClientPage({
    params,
}: {
    params: Promise<{ business: string }>;
}) {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#171719] text-[#F7F4F0]">
                    <div className="text-center">
                        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#B8734E]/30 border-t-[#B8734E]" />
                        <p className="mt-4 text-sm text-[#A8A4A0]">
                            Loading client portal...
                        </p>
                    </div>
                </main>
            }
        >
            <SpaClientPageContent params={params} />
        </Suspense>
    );
}
