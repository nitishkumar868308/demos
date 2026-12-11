import {
    Scissors,
    Sparkles,
    UserCheck,
    Clock,
    ShieldCheck,
    Coffee,
} from "lucide-react";

const benefits = [
    {
        icon: Scissors,
        title: "Expert Barbering",
        description: "Professional haircutting and beard grooming techniques.",
    },
    {
        icon: UserCheck,
        title: "Personal Consultation",
        description: "Services tailored to your face shape and personal style.",
    },
    {
        icon: Sparkles,
        title: "Premium Experience",
        description: "A comfortable and carefully designed grooming environment.",
    },
    {
        icon: Clock,
        title: "Easy Appointments",
        description: "Choose your preferred service, barber and time slot.",
    },
    {
        icon: ShieldCheck,
        title: "Hygiene First",
        description: "Clean tools, organised workstations and careful practices.",
    },
    {
        icon: Coffee,
        title: "Relaxed Atmosphere",
        description: "Enjoy a welcoming space designed for gentlemen.",
    },
];

export default function BarberWhyChooseUs() {
    return (
        <section className="bg-[var(--barber-bg)] px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <div className="max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--barber-primary)]">
                        The Difference
                    </p>

                    <h2 className="mt-5 text-4xl font-bold text-[var(--barber-text)] md:text-5xl">
                        Your Grooming Deserves Better.
                    </h2>
                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;

                        return (
                            <div
                                key={benefit.title}
                                className="border border-[var(--barber-border)] p-7 transition hover:border-[var(--barber-primary)]"
                            >
                                <div className="flex size-14 items-center justify-center bg-[var(--barber-surface)] text-[var(--barber-primary)]">
                                    <Icon size={27} strokeWidth={1.6} />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-[var(--barber-text)]">
                                    {benefit.title}
                                </h3>

                                <p className="mt-3 leading-7 text-[var(--barber-muted)]">
                                    {benefit.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}