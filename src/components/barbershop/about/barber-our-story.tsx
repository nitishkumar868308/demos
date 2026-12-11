import Image from "next/image";

export default function BarberOurStory() {
    return (
        <section className="bg-[var(--barber-bg)] px-6 py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                <div className="relative min-h-[420px] overflow-hidden">
                    <Image
                        src="https://images.unsplash.com/photo-1621605815971-fbc98d665033"
                        alt="Professional barber working on a haircut"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--barber-primary)]">
                        Our Story
                    </p>

                    <h2 className="mt-5 text-4xl font-bold leading-tight text-[var(--barber-text)] md:text-5xl">
                        Built On Passion.
                        <br />
                        Defined By Precision.
                    </h2>

                    <p className="mt-7 leading-8 text-[var(--barber-muted)]">
                        The Gentlemen's Den was created around one simple belief:
                        grooming should be more than just a routine. It should
                        be an experience built around confidence, comfort and
                        personal style.
                    </p>

                    <p className="mt-5 leading-8 text-[var(--barber-muted)]">
                        From classic cuts to contemporary fades and detailed
                        beard styling, our approach combines traditional barber
                        craftsmanship with modern grooming techniques.
                    </p>

                    <div className="mt-9 grid grid-cols-2 gap-6 border-t border-[var(--barber-border)] pt-8">
                        <div>
                            <h3 className="text-3xl font-bold text-[var(--barber-primary)]">
                                01
                            </h3>
                            <p className="mt-2 text-sm text-[var(--barber-muted)]">
                                Personalised Style
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-[var(--barber-primary)]">
                                02
                            </h3>
                            <p className="mt-2 text-sm text-[var(--barber-muted)]">
                                Attention To Detail
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}