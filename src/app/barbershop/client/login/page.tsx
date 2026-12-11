
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Scissors } from "lucide-react";
import ClientLoginForm from "@/components/barbershop/client/client-login-form";

export const metadata = {
    title: "Client Login | The Gentlemen's Den",
};

export default function ClientLoginPage() {
    return (
        <main className="grid min-h-screen bg-[var(--client-bg)] lg:grid-cols-2">
            <div className="relative hidden min-h-screen lg:block">
                <Image src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1" alt="The Gentlemen's Den barber studio" fill priority sizes="50vw" className="object-cover" />
                <div className="absolute inset-0 bg-black/70" />
                <div className="absolute bottom-16 left-12 right-12">
                    <p className="text-xs font-bold uppercase tracking-[.35em] text-[#B8734E]">The Gentlemen's Den</p>
                    <h2 className="mt-5 text-5xl font-bold leading-tight text-white">Your Style.<br />Your Experience.<br /><span className="text-[#B8734E]">Your Den.</span></h2>
                </div>
            </div>

            <div className="flex min-h-screen items-center justify-center px-6 py-14">
                <div className="w-full max-w-md">
                    <Link href="/barbershop" className="mb-12 inline-flex items-center gap-2 text-sm text-[var(--client-muted)] hover:text-[var(--client-primary)]"><ArrowLeft size={17} /> Back to website</Link>
                    <div className="mb-9 flex items-center gap-3">
                        <div className="flex size-12 items-center justify-center bg-[var(--client-primary)] text-white"><Scissors size={22} /></div>
                        <div><p className="font-bold tracking-wider text-[var(--client-text)]">THE GENTLEMEN'S DEN</p><p className="text-xs tracking-[.2em] text-[var(--client-primary)]">CLIENT PORTAL</p></div>
                    </div>
                    <h1 className="text-4xl font-bold text-[var(--client-text)]">Welcome Back.</h1>
                    <p className="mt-3 mb-9 text-sm leading-7 text-[var(--client-muted)]">Sign in to manage your appointments and personal details.</p>
                    <ClientLoginForm />
                </div>
            </div>
        </main>
    );
}
