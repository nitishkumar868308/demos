import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SALON_STYLISTS } from "@/lib/salon/data";

export function generateStaticParams() {
    return SALON_STYLISTS.map((stylist) => ({ slug: stylist.id }));
}

export default async function StylistDetailsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const stylist = SALON_STYLISTS.find((item) => item.id === slug);

    if (!stylist) notFound();

    return (
        <section className="px-5 py-16 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <Link
                    href="/salon/stylists"
                    className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#C6A477]"
                >
                    <ArrowLeft size={15} /> All Stylists
                </Link>

                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src={stylist.image}
                            alt={stylist.name}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A477]">
                            Meet Your Specialist
                        </p>
                        <h1 className="mt-5 font-serif text-5xl sm:text-6xl">
                            {stylist.name}
                        </h1>
                        <p className="mt-4 text-sm text-[#C6A477]">{stylist.role}</p>
                        <p className="mt-6 text-sm text-white/50">{stylist.experience}</p>

                        <p className="mt-8 text-sm leading-8 text-white/55">
                            At MAISON ÉLAN, every specialist believes that great beauty
                            begins with understanding the individual. {stylist.name} brings
                            a thoughtful approach to every consultation, combining
                            professional experience with a passion for personal expression.
                        </p>

                        <div className="mt-9 border-t border-white/10 pt-7">
                            <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                                Specialties
                            </p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                {stylist.specialties.map((specialty) => (
                                    <span
                                        key={specialty}
                                        className="border border-[#C6A477]/30 px-4 py-2 text-xs text-[#D6B88F]"
                                    >
                                        {specialty}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <Link
                            href={`/salon/booking?stylist=${stylist.id}`}
                            className="mt-9 inline-flex min-h-14 items-center gap-3 bg-[#C6A477] px-8 text-xs uppercase tracking-[0.18em] text-[#211B15] transition hover:bg-[#D7B98E]"
                        >
                            Book with {stylist.name.split(" ")[0]}
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}