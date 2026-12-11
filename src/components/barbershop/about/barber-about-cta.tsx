import Link from "next/link";

export default function BarberAboutCta() {
    return (
        <section className="bg-[var(--barber-bg)] px-6 py-24">
            <div className="mx-auto max-w-5xl border border-[var(--barber-border)] bg-[var(--barber-surface)] px-7 py-16 text-center md:px-16">
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--barber-primary)]">
                    Your Chair Is Waiting
                </p>

                <h2 className="mt-5 text-4xl font-bold text-[var(--barber-text)] md:text-5xl">
                    Ready For A Fresh Look?
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-[var(--barber-muted)]">
                    Find your style, choose your barber and book your next
                    grooming experience.
                </p>

                <Link
                    href="/barbershop/booking"
                    className="mt-9 inline-flex bg-[var(--barber-primary)] px-9 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-85"
                >
                    Book Your Appointment
                </Link>
            </div>
        </section>
    );
}