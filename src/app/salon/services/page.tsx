import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";
import { SALON_SERVICES } from "@/lib/salon/data";
import { formatSalonPrice } from "@/lib/salon/utils";

export const metadata = {
    title: "Our Services",
    description: "Explore hair, skin, nail and makeup services at MAISON ÉLAN.",
};

export default function ServicesPage() {
    const categories = [...new Set(SALON_SERVICES.map((service) => service.category))];

    return (
        <>
            <SalonPageHero
                eyebrow="Our Services"
                title="The art of feeling your best."
                description="Explore our collection of carefully considered beauty experiences, each designed around your individual style."
                image="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
            />

            <section className="px-5 py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {categories.map((category) => {
                        const services = SALON_SERVICES.filter(
                            (service) => service.category === category
                        );

                        return (
                            <div key={category} className="mb-20 last:mb-0">
                                <div className="mb-9 flex items-end justify-between border-b border-white/10 pb-5">
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.3em] text-[#C6A477]">
                                            Our Collection
                                        </p>
                                        <h2 className="mt-3 font-serif text-4xl">{category}</h2>
                                    </div>
                                    <span className="text-xs text-white/40">
                                        {services.length} experiences
                                    </span>
                                </div>

                                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                                    {services.map((service) => (
                                        <Link
                                            key={service.id}
                                            href={`/salon/services/${service.id}`}
                                            className="group border border-white/10 bg-[#211E1A]"
                                        >
                                            <div className="relative aspect-[5/4] overflow-hidden">
                                                <Image
                                                    src={service.image}
                                                    alt={service.name}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, 33vw"
                                                    className="object-cover transition duration-700 group-hover:scale-105"
                                                />
                                            </div>
                                            <div className="p-6">
                                                <h3 className="font-serif text-2xl">{service.name}</h3>
                                                <p className="mt-3 text-xs leading-6 text-white/45">
                                                    {service.description}
                                                </p>
                                                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                                                    <div>
                                                        <p className="text-sm text-[#D6B88F]">
                                                            {formatSalonPrice(service.price)}
                                                        </p>
                                                        <p className="mt-1 text-[10px] text-white/35">
                                                            {service.duration} minutes
                                                        </p>
                                                    </div>
                                                    <ArrowUpRight className="text-[#C6A477]" size={19} />
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </>
    );
}