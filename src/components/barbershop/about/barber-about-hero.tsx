import Image from "next/image";
import Link from "next/link";

export default function BarberAboutHero() {
    return (
        <section className="relative min-h-[540px] overflow-hidden">
            <Image
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1"
                alt="Premium gentlemen barber shop"
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />

            <div className="absolute inset-0 bg-black/75" />

            <div className="relative mx-auto flex min-h-[540px] max-w-7xl items-center px-6 py-24">
                <div className="max-w-3xl">
                    <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[var(--barber-primary)]">
                        The Story Behind The Craft
                    </p>

                    <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
                        More Than A
                        <span className="block text-[var(--barber-primary)]">
                            Barber Shop.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                        A place where timeless grooming meets modern style.
                        Every detail matters, every cut has a purpose, and
                        every gentleman deserves to look his best.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            href="/barbershop/booking"
                            className="bg-[var(--barber-primary)] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-85"
                        >
                            Book Appointment
                        </Link>

                        <Link
                            href="/barbershop/services"
                            className="border border-white/40 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
                        >
                            Explore Services
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}