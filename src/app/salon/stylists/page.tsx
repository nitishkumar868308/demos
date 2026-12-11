import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";
import { SALON_STYLISTS } from "@/lib/salon/data";

export const metadata = {
    title: "Our Stylists",
    description: "Meet the beauty professionals at MAISON ÉLAN.",
};

export default function StylistsPage() {
    return (
        <>
            <SalonPageHero
                eyebrow="Meet the Artists"
                title="Creative minds. Skilled hands."
                description="Get to know the specialists who bring care, creativity and expertise to every appointment."
                image="https://images.unsplash.com/photo-1560066984-138dadb4c035"
            />

            <section className="px-5 py-20 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {SALON_STYLISTS.map((stylist) => (
                        <Link
                            key={stylist.id}
                            href={`/salon/stylists/${stylist.id}`}
                            className="group"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-[#211E1A]">
                                <Image
                                    src={stylist.image}
                                    alt={stylist.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 33vw"
                                    className="object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex items-end justify-between gap-3 pt-6">
                                <div>
                                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#C6A477]">
                                        {stylist.role}
                                    </p>
                                    <h2 className="mt-2 font-serif text-2xl">{stylist.name}</h2>
                                    <p className="mt-2 text-xs text-white/40">
                                        {stylist.experience}
                                    </p>
                                </div>
                                <ArrowUpRight
                                    size={20}
                                    className="mb-1 text-[#C6A477] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}