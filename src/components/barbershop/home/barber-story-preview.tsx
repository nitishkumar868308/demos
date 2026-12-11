import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const values = [
    "Attention to every detail",
    "Personalised grooming advice",
    "Craftsmanship over shortcuts",
    "A welcoming space for every gentleman",
];

export function BarberStoryPreview() {
    return (
        <section
            className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
            style={{ background: "var(--barber-surface)" }}
        >
            <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
                <div className="relative mx-auto w-full max-w-[590px]">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c"
                            alt="Barber carefully working on a gentleman's haircut"
                            fill
                            sizes="(max-width: 1024px) 90vw, 45vw"
                            className="object-cover"
                        />
                    </div>

                    <div
                        className="absolute -bottom-7 -right-3 max-w-[220px] p-6 sm:-right-7"
                        style={{ background: "var(--barber-primary)", color: "#FFFFFF" }}
                    >
                        <p className="font-serif text-4xl">The Art</p>
                        <p className="mt-1 text-xs tracking-[0.18em]">
                            OF THE PERFECT CUT
                        </p>
                    </div>

                    <div
                        className="absolute -left-3 -top-3 h-24 w-24 border sm:-left-5 sm:-top-5"
                        style={{ borderColor: "var(--barber-primary)" }}
                    />
                </div>

                <div className="lg:py-10">
                    <p
                        className="text-[10px] font-bold tracking-[0.35em]"
                        style={{ color: "var(--barber-primary)" }}
                    >
                        OUR PHILOSOPHY
                    </p>

                    <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                        Good Grooming.
                        <br />
                        <span className="italic" style={{ color: "var(--barber-primary)" }}>
                            Great Character.
                        </span>
                    </h2>

                    <p
                        className="mt-7 text-sm leading-8"
                        style={{ color: "var(--barber-muted)" }}
                    >
                        We believe a great barbering experience is about more than
                        the final look. It is about the conversation, the craft,
                        the confidence and the care that goes into every detail.
                    </p>

                    <p
                        className="mt-4 text-sm leading-8"
                        style={{ color: "var(--barber-muted)" }}
                    >
                        At The Gentlemen's Den, every appointment is an opportunity
                        to refine your personal style with thoughtful service and
                        professional craftsmanship.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {values.map((value) => (
                            <div key={value} className="flex items-center gap-3">
                                <span
                                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                                    style={{
                                        background: "var(--barber-secondary)",
                                        color: "var(--barber-primary)",
                                    }}
                                >
                                    <Check size={14} />
                                </span>
                                <span className="text-sm">{value}</span>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/barbershop/about"
                        className="mt-10 inline-flex items-center gap-3 border-b pb-3 text-xs font-bold tracking-[0.17em]"
                        style={{
                            borderColor: "var(--barber-primary)",
                            color: "var(--barber-primary)",
                        }}
                    >
                        DISCOVER OUR STORY <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}