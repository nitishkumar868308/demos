
import { notFound } from "next/navigation";
import { SpaSite } from "@/components/spa/spa-site";
import { businesses, getBusinessConfig } from "@/config/businesses";

export function generateStaticParams() {
    return Object.keys(businesses).map((business) => ({
        business,
    }));
}

export default async function BusinessPage({
    params,
}: {
    params: Promise<{ business: string }>;
}) {
    const { business } = await params;

    if (business !== "spa") {
        notFound();
    }

    const config = getBusinessConfig("spa");

    if (!config) notFound();

    return <SpaSite slug={[]} />;
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ business: string }>;
}) {
    const { business } = await params;

    if (business !== "spa") {
        return { title: "Not Found" };
    }

    return {
        title: "Aurelle Spa | Luxury Wellness Experiences",
        description:
            "Discover luxury spa treatments, wellness rituals and relaxing experiences at Aurelle Spa.",
    };
}
