import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock3, ArrowLeft, ArrowUpRight } from "lucide-react";
import { SALON_SERVICES } from "@/lib/salon/data";
import { formatSalonPrice } from "@/lib/salon/utils";

export function generateStaticParams() {
    return SALON_SERVICES.map((service) => ({ slug: service.id }));
}

export default async function ServiceDetailsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const service = SALON_SERVICES.find((item) => item.id === slug);

    if (!service) notFound();

    return (
        <section className="px-5 py-16 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <Link
                    href="/salon/services"
                    className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#C6A477]"
                >
                    <ArrowLeft size={15} /> All Services
                </Link>

                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src={service.image}
                            alt={service.name}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A477]">
                            {service.category} Experience
                        </p>
                        <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
                            {service.name}
                        </h1>
                        <p className="mt-7 text-sm leading-8 text-white/55">
                            {service.description}
                        </p>

                        <div className="mt-9 grid grid-cols-2 gap-5 border-y border-white/10 py-6">
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                                    Starting Price
                                </p>
                                <p className="mt-2 text-2xl text-[#D6B88F]">
                                    {formatSalonPrice(service.price)}
                                </p>
                            </div>
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                                    Duration
                                </p>
                                <p className="mt-3 flex items-center gap-2 text-lg">
                                    <Clock3 size={17} className="text-[#C6A477]" />
                                    {service.duration} min
                                </p>
                            </div>
                        </div>

                        <p className="mt-8 text-sm leading-7 text-white/50">
                            Your appointment begins with a consultation so our specialist
                            can understand your preferences and recommend the right approach.
                        </p>

                        <Link
                            href={`/salon/booking?service=${service.id}`}
                            className="mt-9 inline-flex min-h-14 items-center gap-3 bg-[#C6A477] px-8 text-xs uppercase tracking-[0.18em] text-[#211B15] transition hover:bg-[#D7B98E]"
                        >
                            Book This Service <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}