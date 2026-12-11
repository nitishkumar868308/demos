
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { barbers } from "@/data/barbershop/public-data";

export const metadata = {
    title: "Meet Our Barbers | The Gentlemen's Den",
};

export default function BarbersPage() {
    return (
        <main className="min-h-screen bg-[var(--barber-bg)]">
            <section className="px-6 py-24 text-center">
                <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">The People Behind The Craft</p>
                <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)] md:text-7xl">Meet Your <span className="text-[var(--barber-primary)]">Barbers.</span></h1>
                <p className="mx-auto mt-6 max-w-2xl leading-8 text-[var(--barber-muted)]">Get to know the professionals who bring precision, character and craftsmanship to every appointment.</p>
            </section>

            <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
                {barbers.map((barber) => (
                    <article key={barber.id} className="group border border-[var(--barber-border)] bg-[var(--barber-surface)]">
                        <div className="relative h-[390px] overflow-hidden">
                            <Image src={barber.image} alt={barber.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                        </div>
                        <div className="p-7">
                            <p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--barber-primary)]">{barber.role}</p>
                            <h2 className="mt-3 text-2xl font-bold text-[var(--barber-text)]">{barber.name}</h2>
                            <p className="mt-3 leading-7 text-[var(--barber-muted)]">{barber.bio}</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {barber.specialties.map((specialty) => <span key={specialty} className="border border-[var(--barber-border)] px-3 py-2 text-xs text-[var(--barber-muted)]">{specialty}</span>)}
                            </div>
                            <Link href={`/barbershop/barbers/${barber.slug}`} className="mt-7 flex items-center justify-between border-t border-[var(--barber-border)] pt-5 text-sm font-bold uppercase tracking-widest text-[var(--barber-primary)]">
                                View Profile <ArrowUpRight size={19} />
                            </Link>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}
