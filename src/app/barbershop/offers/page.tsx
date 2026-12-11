
import Link from "next/link";
import { Tag, Clock, ArrowUpRight } from "lucide-react";
import { offers } from "@/data/barbershop/public-data";

export const metadata = {
    title: "Special Offers | The Gentlemen's Den",
};

export default function BarberOffersPage() {
    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-20">
            <div className="mx-auto max-w-7xl">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">Exclusive Experiences</p>
                    <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)] md:text-7xl">The Den <span className="text-[var(--barber-primary)]">Offers.</span></h1>
                    <p className="mx-auto mt-6 max-w-2xl leading-8 text-[var(--barber-muted)]">Explore our featured grooming combinations and special packages.</p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2">
                    {offers.map((offer) => (
                        <article key={offer.id} className="relative overflow-hidden border border-[var(--barber-border)] bg-[var(--barber-surface)] p-8 md:p-11">
                            <div className="absolute -right-8 -top-8 size-40 rounded-full border-[25px] border-[var(--barber-primary)]/10" />
                            <div className="relative">
                                <Tag className="text-[var(--barber-primary)]" size={30} />
                                <p className="mt-7 text-xs font-bold uppercase tracking-[.25em] text-[var(--barber-primary)]">Featured Package</p>
                                <h2 className="mt-3 text-3xl font-bold text-[var(--barber-text)]">{offer.title}</h2>
                                <p className="mt-4 max-w-md leading-7 text-[var(--barber-muted)]">{offer.description}</p>

                                <div className="mt-8 flex items-end gap-4">
                                    <span className="text-4xl font-bold text-[var(--barber-primary)]">₹{offer.price}</span>
                                    <span className="mb-1 text-lg text-[var(--barber-muted)] line-through">₹{offer.originalPrice}</span>
                                </div>

                                <div className="mt-7 border-y border-[var(--barber-border)] py-5">
                                    <p className="text-xs uppercase tracking-widest text-[var(--barber-muted)]">Offer Code</p>
                                    <p className="mt-2 inline-block border border-dashed border-[var(--barber-primary)] px-5 py-3 font-bold tracking-[.2em] text-[var(--barber-text)]">{offer.code}</p>
                                    <p className="mt-4 flex items-center gap-2 text-xs text-[var(--barber-muted)]"><Clock size={14} /> {offer.validity}</p>
                                </div>

                                <Link href={`/barbershop/booking?offer=${offer.id}`} className="mt-7 flex items-center justify-between text-sm font-bold uppercase tracking-widest text-[var(--barber-primary)]">
                                    Book This Offer <ArrowUpRight size={20} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
                <p className="mt-8 text-center text-xs text-[var(--barber-muted)]">Demo packages and prices. Configure actual offer availability and terms before publishing.</p>
            </div>
        </main>
    );
}
