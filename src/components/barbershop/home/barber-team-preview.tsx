import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { barberStaff } from "@/data/barbershop/seed";

export function BarberTeamPreview() {
    const team = barberStaff.filter((staff) => staff.isAvailable);

    return (
        <section
            className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
            style={{ background: "var(--barber-bg)" }}
        >
            <div className="mx-auto max-w-[1440px]">
                <div className="text-center">
                    <p
                        className="text-[10px] font-bold tracking-[0.35em]"
                        style={{ color: "var(--barber-primary)" }}
                    >
                        THE HANDS BEHIND THE CRAFT
                    </p>
                    <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl">
                        Meet Your Barbers
                    </h2>
                    <p
                        className="mx-auto mt-5 max-w-xl text-sm leading-7"
                        style={{ color: "var(--barber-muted)" }}
                    >
                        Skilled professionals who understand that the right
                        details make all the difference.
                    </p>
                </div>

                <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((barber, index) => (
                        <article key={barber.id} className="group">
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f"
                                    alt={barber.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                <span className="absolute left-5 top-5 bg-black/65 px-3 py-2 text-[10px] tracking-widest text-white">
                                    BARBER 0{index + 1}
                                </span>
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A17F]">
                                        {barber.designation}
                                    </p>
                                    <h3 className="mt-2 font-serif text-3xl">
                                        {barber.name}
                                    </h3>
                                    <p className="mt-2 text-xs text-white/65">
                                        {barber.experience}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-4">
                                {barber.specialization.map((specialty) => (
                                    <span
                                        key={specialty}
                                        className="border px-3 py-2 text-[10px]"
                                        style={{
                                            borderColor: "var(--barber-border)",
                                            color: "var(--barber-muted)",
                                        }}
                                    >
                                        {specialty}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        href="/barbershop/barbers"
                        className="inline-flex items-center gap-3 text-xs font-bold tracking-widest"
                        style={{ color: "var(--barber-primary)" }}
                    >
                        MEET THE ENTIRE TEAM <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}