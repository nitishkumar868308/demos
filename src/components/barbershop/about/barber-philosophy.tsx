const values = [
    {
        number: "01",
        title: "Precision",
        description:
            "Every cut, line and detail is handled with care and attention.",
    },
    {
        number: "02",
        title: "Character",
        description:
            "Your personal style should reflect who you are, not follow every trend.",
    },
    {
        number: "03",
        title: "Craftsmanship",
        description:
            "We value barbering as a skill built through practice, patience and passion.",
    },
];

export default function BarberPhilosophy() {
    return (
        <section className="bg-[var(--barber-surface)] px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--barber-primary)]">
                        What We Believe
                    </p>

                    <h2 className="mt-5 text-4xl font-bold text-[var(--barber-text)] md:text-5xl">
                        The Values Behind Our Craft
                    </h2>

                    <p className="mt-5 leading-8 text-[var(--barber-muted)]">
                        Three principles guide everything we do, from the
                        first consultation to the final finishing touch.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-3">
                    {values.map((value) => (
                        <div
                            key={value.number}
                            className="border border-[var(--barber-border)] bg-[var(--barber-bg)] p-9 transition duration-300 hover:-translate-y-2 hover:border-[var(--barber-primary)]"
                        >
                            <span className="text-5xl font-light text-[var(--barber-primary)]">
                                {value.number}
                            </span>

                            <h3 className="mt-8 text-2xl font-bold text-[var(--barber-text)]">
                                {value.title}
                            </h3>

                            <p className="mt-4 leading-7 text-[var(--barber-muted)]">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}