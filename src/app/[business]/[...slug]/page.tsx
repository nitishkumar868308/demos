
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SpaSite } from "@/components/spa/spa-site";
import { spaServices } from "@/data/spa/content";

const routes = [
    "about",
    "services",
    "packages",
    "staff",
    "gallery",
    "contact",
    "faqs",
    "book",
];

type PageProps = {
    params: Promise<{
        business: string;
        slug: string[];
    }>;
    searchParams: Promise<{
        service?: string;
        package?: string;
    }>;
};

export function generateStaticParams() {
    return [
        ...routes.map((slug) => ({
            business: "spa",
            slug: [slug],
        })),
        ...spaServices.map((service) => ({
            business: "spa",
            slug: ["services", service.id],
        })),
    ];
}

async function SpaSubPageContent({
    params,
    searchParams,
}: PageProps) {
    const { business, slug } = await params;
    const query = await searchParams;

    if (business !== "spa") {
        notFound();
    }

    if (!slug || slug.length === 0 || !routes.includes(slug[0])) {
        notFound();
    }

    if (slug.length > 1) {
        const validDetail =
            slug.length === 2 &&
            slug[0] === "services" &&
            spaServices.some((service) => service.id === slug[1]);

        if (!validDetail) {
            notFound();
        }
    }

    return (
        <SpaSite
            slug={slug}
            serviceId={query.service}
            packageId={query.package}
        />
    );
}

export default function SpaSubPage(props: PageProps) {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-[60vh] items-center justify-center bg-[#171719] text-[#F7F4F0]">
                    <div className="text-center">
                        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#B8734E]/30 border-t-[#B8734E]" />
                        <p className="mt-4 text-sm text-[#A8A4A0]">
                            Loading page...
                        </p>
                    </div>
                </main>
            }
        >
            <SpaSubPageContent {...props} />
        </Suspense>
    );
}

export async function generateMetadata({
    params,
}: {
    params: PageProps["params"];
}) {
    const { business, slug } = await params;

    if (business !== "spa") {
        return { title: "Not Found" };
    }

    const service = slug[1]
        ? spaServices.find((item) => item.id === slug[1])
        : undefined;

    const titles: Record<string, string> = {
        about: "Our Story",
        services: "Spa Treatments",
        packages: "Wellness Packages",
        staff: "Our Therapists",
        gallery: "Spa Gallery",
        contact: "Contact Us",
        faqs: "Frequently Asked Questions",
        book: "Book an Appointment",
    };

    return {
        title: service
            ? `${service.name} | Aurelle Spa`
            : `${titles[slug[0]] || "Spa"} | Aurelle Spa`,
    };
}
