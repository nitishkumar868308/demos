import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Scissors } from "lucide-react";

export function BarberHero() {
    return (
        <section
            className="relative isolate min-h-[680px] overflow-hidden sm:min-h-[760px]"
            style={{ background: "#18191B" }}
        >
            <Image
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1"
                alt="Luxury barber shop interior"
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

            <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] items-center px-5 py-24 sm:min-h-[760px] sm:px-8 lg:px-12">
                <div className="max-w-3xl">
                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-px w-12 bg-[#B8734E]" />
                        <span className="text-[10px] font-bold tracking-[0.35em] text-[#D5C4B2] sm:text-xs">
                            THE MODERN GENTLEMAN
                        </span>
                    </div>

                    <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-8xl">
                        Where Every
                        <br />
                        Detail Defines
                        <br />
                        <span className="italic text-[#C58A67]">Your Style.</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                        Exceptional cuts, considered grooming and a refined
                        barbering experience. Step in for the craft. Walk out
                        with confidence.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/barbershop/booking"
                            className="inline-flex h-14 items-center justify-center gap-3 bg-[#B8734E] px-7 text-xs font-bold tracking-[0.14em] text-white transition hover:bg-[#985638]"
                        >
                            BOOK YOUR CHAIR
                            <ArrowUpRight size={17} />
                        </Link>

                        <Link
                            href="/barbershop/services"
                            className="inline-flex h-14 items-center justify-center gap-3 border border-white/30 px-7 text-xs font-bold tracking-[0.14em] text-white transition hover:border-[#B8734E] hover:text-[#D5C4B2]"
                        >
                            EXPLORE SERVICES
                            <Scissors size={16} />
                        </Link>
                    </div>

                    <div className="mt-16 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/20 pt-7">
                        <div>
                            <p className="font-serif text-3xl text-white">01</p>
                            <p className="mt-1 text-[10px] tracking-[0.2em] text-white/55">
                                PERSONAL STYLE
                            </p>
                        </div>
                        <div>
                            <p className="font-serif text-3xl text-white">02</p>
                            <p className="mt-1 text-[10px] tracking-[0.2em] text-white/55">
                                EXPERT BARBERS
                            </p>
                        </div>
                        <div>
                            <p className="font-serif text-3xl text-white">03</p>
                            <p className="mt-1 text-[10px] tracking-[0.2em] text-white/55">
                                PREMIUM CARE
                            </p>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-9 right-8 hidden items-center gap-3 text-[10px] tracking-[0.25em] text-white/60 lg:flex">
                    <ArrowDown size={15} />
                    SCROLL TO DISCOVER
                </div>
            </div>
        </section>
    );
}