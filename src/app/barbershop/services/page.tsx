
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";
import { services } from "@/data/barbershop/public-data";

export const metadata = {
    title: "Our Services | The Gentlemen's Den",
    description: "Explore premium haircuts, beard grooming and men's grooming services.",
};

export default function BarberServicesPage() {
    return (
        <main className="bg-[var(--barber-bg)]">
            <section className="relative overflow-hidden border-b border-[var(--barber-border)] px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">The Art Of Grooming</p>
                    <h1 className="mt-5 max-w-3xl text-5xl font-bold text-[var(--barber-text)] md:text-7xl">Services Made For <span className="text-[var(--barber-primary)]">Your Style.</span></h1>
                    <p className="mt-6 max-w-2xl leading-8 text-[var(--barber-muted)]">From precision haircuts to detailed beard grooming, discover services designed around your personal style.</p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <article key={service.id} className="group overflow-hidden border border-[var(--barber-border)] bg-[var(--barber-surface)]">
                            <div className="relative h-64 overflow-hidden">
                                <Image src={service.image} alt={service.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                                <span className="absolute left-4 top-4 bg-black/75 px-4 py-2 text-xs uppercase tracking-widest text-white">{service.category}</span>
                            </div>
                            <div className="p-7">
                                <div className="flex items-start justify-between gap-4">
                                    <h2 className="text-2xl font-bold text-[var(--barber-text)]">{service.name}</h2>
                                    <span className="whitespace-nowrap text-xl font-bold text-[var(--barber-primary)]">₹{service.price}</span>
                                </div>
                                <p className="mt-4 min-h-14 leading-7 text-[var(--barber-muted)]">{service.description}</p>
                                <div className="mt-5 flex items-center gap-2 text-sm text-[var(--barber-muted)]"><Clock size={16} /> {service.duration} minutes</div>
                                <Link href={`/barbershop/services/${service.slug}`} className="mt-7 flex items-center justify-between border-t border-[var(--barber-border)] pt-5 text-sm font-bold uppercase tracking-widest text-[var(--barber-primary)]">
                                    View Details <ArrowUpRight size={19} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
