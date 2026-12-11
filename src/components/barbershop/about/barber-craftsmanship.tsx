import Image from "next/image";

export default function BarberCraftsmanship() {
    return (
        <section className="bg-[var(--barber-surface)] px-6 py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--barber-primary)]">
                        The Art Of Grooming
                    </p>

                    <h2 className="mt-5 text-4xl font-bold leading-tight text-[var(--barber-text)] md:text-5xl">
                        Good Style Is In The Details.
                    </h2>

                    <p className="mt-6 leading-8 text-[var(--barber-muted)]">
                        A great haircut is not just about removing length.
                        It is about understanding proportions, choosing the
                        right technique and creating a finish that feels
                        natural to you.
                    </p>

                    <p className="mt-5 leading-8 text-[var(--barber-muted)]">
                        Our grooming approach focuses on the complete look,
                        combining hair, beard and finishing details into
                        one personalised experience.
                    </p>
                </div>

                <div className="relative min-h-[430px] overflow-hidden">
                    <Image
                        src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c"
                        alt="Barber craftsmanship and grooming"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}