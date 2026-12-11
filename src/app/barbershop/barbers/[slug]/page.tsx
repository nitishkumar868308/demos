
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { barbers, services } from "@/data/barbershop/public-data";

export function generateStaticParams() {
    return barbers.map((barber) => ({ slug: barber.slug }));
}

export default async function BarberProfilePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const barber = barbers.find((item) => item.slug === slug);

    if (!barber) notFound();

    const recommendedServices = services.filter((service) =>
        barber.specialties.some((specialty) =>
            `${service.name} ${service.category}`.toLowerCase().includes(
                specialty.split(" ")[0].toLowerCase()
            )
        )
    );

    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-20">
            <div className="mx-auto max-w-6xl">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div className="relative min-h-[480px] overflow-hidden">
                        <Image src={barber.image} alt={barber.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                    </div>
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">{barber.role}</p>
                        <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)]">{barber.name}</h1>
                        <p className="mt-6 text-lg leading-8 text-[var(--barber-muted)]">{barber.bio}</p>
                        <p className="mt-5 text-sm text-[var(--barber-muted)]">{barber.experience}</p>

                        <h2 className="mt-9 text-xl font-bold text-[var(--barber-text)]">Specialties</h2>
                        <ul className="mt-5 space-y-4">
                            {barber.specialties.map((item) => (
                                <li key={item} className="flex items-center gap-3 text-[var(--barber-muted)]"><CheckCircle2 size={18} className="text-[var(--barber-primary)]" />{item}</li>
                            ))}
                        </ul>
                        <Link href={`/barbershop/booking?barber=${barber.id}`} className="mt-10 inline-flex bg-[var(--barber-primary)] px-9 py-4 text-sm font-bold uppercase tracking-widest text-white">Book With {barber.name.split(" ")[0]}</Link>
                    </div>
                </div>

                {recommendedServices.length > 0 && (
                    <section className="mt-24">
                        <h2 className="text-3xl font-bold text-[var(--barber-text)]">Explore Services</h2>
                        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {recommendedServices.map((service) => (
                                <Link key={service.id} href={`/barbershop/services/${service.slug}`} className="border border-[var(--barber-border)] p-6 hover:border-[var(--barber-primary)]">
                                    <h3 className="text-xl font-bold text-[var(--barber-text)]">{service.name}</h3>
                                    <p className="mt-3 text-[var(--barber-muted)]">₹{service.price} · {service.duration} min</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
