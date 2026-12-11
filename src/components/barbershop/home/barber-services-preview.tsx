import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { barberServices } from "@/data/barbershop/seed";

export function BarberServicesPreview() {
    const services = barberServices.filter((service) => service.isActive);

    return (
        <section
            className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
            style={{ background: "var(--barber-bg)" }}
        >
            <div className="mx-auto max-w-[1440px]">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p
                            className="text-[10px] font-bold tracking-[0.35em]"
                            style={{ color: "var(--barber-primary)" }}
                        >
                            THE CRAFT OF GROOMING
                        </p>
                        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                            More Than a Haircut.
                            <br />
                            <span className="italic" style={{ color: "var(--barber-primary)" }}>
                                It's Your Signature.
                            </span>
                        </h2>
                    </div>

                    <Link
                        href="/barbershop/services"
                        className="inline-flex items-center gap-3 text-xs font-bold tracking-widest"
                        style={{ color: "var(--barber-primary)" }}
                    >
                        VIEW ALL SERVICES <ArrowUpRight size={17} />
                    </Link>
                </div>

                <div className="mt-14 grid gap-6 md:grid-cols-2">
                    {services.map((service, index) => (
                        <article
                            key={service.id}
                            className="group overflow-hidden border transition duration-300 hover:-translate-y-1"
                            style={{
                                background: "var(--barber-surface)",
                                borderColor: "var(--barber-border)",
                            }}
                        >
                            <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
                                <div className="relative min-h-[240px] overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1621605815971-fbc98d665033"
                                        alt={service.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, 40vw"
                                        className="object-cover transition duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/10" />
                                    <span className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 font-serif text-sm text-white">
                                        0{index + 1}
                                    </span>
                                </div>

                                <div className="flex flex-col justify-between p-6 sm:p-7">
                                    <div>
                                        <p
                                            className="text-[10px] font-bold uppercase tracking-[0.25em]"
                                            style={{ color: "var(--barber-primary)" }}
                                        >
                                            {service.category}
                                        </p>
                                        <h3 className="mt-3 font-serif text-2xl">
                                            {service.name}
                                        </h3>
                                        <p
                                            className="mt-3 text-sm leading-6"
                                            style={{ color: "var(--barber-muted)" }}
                                        >
                                            {service.description}
                                        </p>
                                    </div>

                                    <div
                                        className="mt-8 flex items-end justify-between border-t pt-5"
                                        style={{ borderColor: "var(--barber-border)" }}
                                    >
                                        <div>
                                            <p className="font-serif text-2xl">
                                                ₹{service.price.toLocaleString("en-IN")}
                                            </p>
                                            <p
                                                className="mt-2 flex items-center gap-2 text-xs"
                                                style={{ color: "var(--barber-muted)" }}
                                            >
                                                <Clock3 size={13} />
                                                {service.duration} minutes
                                            </p>
                                        </div>

                                        <Link
                                            href={`/barbershop/booking?service=${service.id}`}
                                            aria-label={`Book ${service.name}`}
                                            className="flex h-11 w-11 items-center justify-center rounded-full transition hover:brightness-110"
                                            style={{
                                                background: "var(--barber-primary)",
                                                color: "#FFFFFF",
                                            }}
                                        >
                                            <ArrowUpRight size={19} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}