
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpaAdminCRM } from "@/components/spa/admin-crm";

export const metadata: Metadata = {
  title: "Admin Dashboard | AURELLE SPA",
  description:
    "Manage AURELLE SPA appointments, services, staff and customers.",
};

async function SpaAdminPageContent({
  params,
}: {
  params: Promise<{ business: string }>;
}) {
  const { business } = await params;

  if (business !== "spa") {
    notFound();
  }

  return <SpaAdminCRM />;
}

export default function SpaAdminPage({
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
              Loading admin dashboard...
            </p>
          </div>
        </main>
      }
    >
      <SpaAdminPageContent params={params} />
    </Suspense>
  );
}
