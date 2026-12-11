
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, CheckCircle2, ArrowLeft } from "lucide-react";
import { services } from "@/data/barbershop/public-data";

export function generateStaticParams() {
    return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const service = services.find((item) => item.slug === slug);

    if (!service) notFound();

    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-16">
            <div className="mx-auto max-w-7xl">
                <Link href="/barbershop/services" className="mb-10 inline-flex items-center gap-2 text-sm text-[var(--barber-muted)] hover:text-[var(--barber-primary)]">
                    <ArrowLeft size={17} /> All Services
                </Link>

                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <div className="relative min-h-[430px] overflow-hidden">
                        <Image src={service.image} alt={service.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                    </div>

                    <div>
                        <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">{service.category} Service</p>
                        <h1 className="mt-5 text-4xl font-bold text-[var(--barber-text)] md:text-6xl">{service.name}</h1>
                        <p className="mt-6 leading-8 text-[var(--barber-muted)]">{service.details}</p>

                        <div className="mt-8 flex flex-wrap gap-8 border-y border-[var(--barber-border)] py-6">
                            <div>
                                <p className="text-sm text-[var(--barber-muted)]">Service Price</p>
                                <p className="mt-1 text-3xl font-bold text-[var(--barber-primary)]">₹{service.price}</p>
                            </div>
                            <div>
                                <p className="text-sm text-[var(--barber-muted)]">Duration</p>
                                <p className="mt-2 flex items-center gap-2 text-xl font-semibold text-[var(--barber-text)]"><Clock size={18} /> {service.duration} min</p>
                            </div>
                        </div>

                        <h2 className="mt-8 text-xl font-bold text-[var(--barber-text)]">What's Included</h2>
                        <ul className="mt-5 space-y-4">
                            {service.features.map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-[var(--barber-muted)]"><CheckCircle2 className="text-[var(--barber-primary)]" size={19} />{feature}</li>
                            ))}
                        </ul>

                        <Link href={`/barbershop/booking?service=${service.id}`} className="mt-10 inline-flex bg-[var(--barber-primary)] px-9 py-4 text-sm font-bold uppercase tracking-widest text-white hover:opacity-85">
                            Book This Service
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
