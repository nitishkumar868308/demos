import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gift, Sparkles } from "lucide-react";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";

const offers = [
    {
        id: "hair-refresh",
        name: "The Hair Refresh",
        subtitle: "A little care goes a long way",
        description:
            "A signature haircut paired with a nourishing hair ritual for a refreshed look.",
        price: 2999,
        originalPrice: 4000,
        image: "https://images.unsplash.com/photo-1562322140-8baeececf3df",
        tag: "Featured Experience",
    },
    {
        id: "beauty-day",
        name: "The Beauty Day",
        subtitle: "Your time to unwind",
        description:
            "A curated facial and classic manicure experience for a little personal indulgence.",
        price: 3199,
        originalPrice: 4200,
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881",
        tag: "Self-Care Edit",
    },
    {
        id: "occasion-ready",
        name: "Occasion Ready",
        subtitle: "Make an entrance",
        description:
            "An event makeup experience with a professional finishing touch.",
        price: 2999,
        originalPrice: 3500,
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2",
        tag: "Special Moments",
    },
];

export const metadata = {
    title: "Special Offers",
    description: "Explore curated beauty packages at MAISON ÉLAN.",
};

export default function OffersPage() {
    return (
        <>
            <SalonPageHero
                eyebrow="The ÉLAN Edit"
                title="Beautiful experiences, thoughtfully paired."
                description="Explore our curated packages designed to make your next visit even more special."
                image="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
            />

            <section className="px-5 py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <Gift className="mx-auto text-[#C6A477]" size={28} />
                        <h2 className="mt-5 font-serif text-4xl">The Current Edit</h2>
                        <p className="mt-4 text-sm text-white/45">
                            A selection of experiences to enjoy or gift.
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {offers.map((offer) => (
                            <article
                                key={offer.id}
                                className="overflow-hidden border border-white/10 bg-[#211E1A]"
                            >
                                <div className="relative aspect-[5/4]">
                                    <Image
                                        src={offer.image}
                                        alt={offer.name}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 33vw"
                                        className="object-cover"
                                    />
                                    <span className="absolute left-4 top-4 bg-[#C6A477] px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-[#211B15]">
                                        {offer.tag}
                                    </span>
                                </div>
                                <div className="p-7">
                                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#C6A477]">
                                        {offer.subtitle}
                                    </p>
                                    <h3 className="mt-3 font-serif text-3xl">{offer.name}</h3>
                                    <p className="mt-4 min-h-14 text-sm leading-7 text-white/50">
                                        {offer.description}
                                    </p>
                                    <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6">
                                        <span className="text-2xl text-[#D6B88F]">
                                            ₹{offer.price.toLocaleString("en-IN")}
                                        </span>
                                        <span className="text-sm text-white/35 line-through">
                                            ₹{offer.originalPrice.toLocaleString("en-IN")}
                                        </span>
                                    </div>
                                    <Link
                                        href={`/salon/booking?offer=${offer.id}`}
                                        className="mt-7 flex min-h-12 items-center justify-center gap-3 bg-[#C6A477] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#211B15] transition hover:bg-[#D7B98E]"
                                    >
                                        Choose This Experience <ArrowUpRight size={15} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className="mt-8 text-center text-[10px] text-white/35">
                        Demo package pricing for website presentation. Offers are not
                        connected to a payment system.
                    </p>
                </div>
            </section>
        </>
    );
}