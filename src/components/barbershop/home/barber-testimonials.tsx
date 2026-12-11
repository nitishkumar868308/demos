import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        name: "Rahul S.",
        service: "Signature Haircut",
        review:
            "Exactly the kind of haircut I wanted. Great attention to detail and a very comfortable experience.",
    },
    {
        name: "Aman K.",
        service: "Beard Grooming",
        review:
            "The beard styling was excellent. The barber understood what suited me and delivered a clean finish.",
    },
    {
        name: "Vikram R.",
        service: "Grooming Experience",
        review:
            "Professional service, great atmosphere and a premium experience from start to finish.",
    },
];

export function BarberTestimonials() {
    return (
        <section
            className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28"
            style={{ background: "var(--barber-surface)" }}
        >
            <div className="mx-auto max-w-[1440px]">
                <div className="text-center">
                    <p
                        className="text-[10px] font-bold tracking-[0.35em]"
                        style={{ color: "var(--barber-primary)" }}
                    >
                        WORDS FROM OUR CLIENTS
                    </p>
                    <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                        The Experience Speaks
                    </h2>
                </div>

                <div className="mt-14 grid gap-5 md:grid-cols-3">
                    {testimonials.map((item) => (
                        <article
                            key={item.name}
                            className="border p-7 sm:p-9"
                            style={{
                                background: "var(--barber-bg)",
                                borderColor: "var(--barber-border)",
                            }}
                        >
                            <Quote
                                size={29}
                                style={{ color: "var(--barber-primary)" }}
                            />

                            <div className="mt-6 flex gap-1">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        size={14}
                                        fill="var(--barber-primary)"
                                        color="var(--barber-primary)"
                                    />
                                ))}
                            </div>

                            <p className="mt-5 min-h-[110px] font-serif text-xl leading-8">
                                "{item.review}"
                            </p>

                            <div
                                className="mt-7 border-t pt-5"
                                style={{ borderColor: "var(--barber-border)" }}
                            >
                                <p className="text-sm font-bold">{item.name}</p>
                                <p
                                    className="mt-1 text-xs"
                                    style={{ color: "var(--barber-muted)" }}
                                >
                                    {item.service}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <p
                    className="mt-6 text-center text-[10px]"
                    style={{ color: "var(--barber-muted)" }}
                >
                    Sample testimonials for this demo website.
                </p>
            </div>
        </section>
    );
}