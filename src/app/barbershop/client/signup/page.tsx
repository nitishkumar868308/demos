
import Link from "next/link";
import { ArrowLeft, Scissors } from "lucide-react";
import ClientSignupForm from "@/components/barbershop/client/client-signup-form";

export const metadata = {
    title: "Create Client Account | The Gentlemen's Den",
};

export default function ClientSignupPage() {
    return (
        <main className="min-h-screen bg-[var(--client-bg)] px-6 py-12">
            <div className="mx-auto max-w-xl">
                <Link href="/barbershop" className="inline-flex items-center gap-2 text-sm text-[var(--client-muted)] hover:text-[var(--client-primary)]"><ArrowLeft size={17} /> Back to website</Link>
                <div className="mb-8 mt-10 flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center bg-[var(--client-primary)] text-white"><Scissors size={22} /></div>
                    <div><p className="font-bold tracking-wider text-[var(--client-text)]">THE GENTLEMEN'S DEN</p><p className="text-xs tracking-[.2em] text-[var(--client-primary)]">MEMBERSHIP</p></div>
                </div>
                <h1 className="text-4xl font-bold text-[var(--client-text)]">Create Your Account.</h1>
                <p className="mb-9 mt-3 text-sm leading-7 text-[var(--client-muted)]">Join The Den and keep your grooming appointments organised.</p>
                <div className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6 md:p-9">
                    <ClientSignupForm />
                </div>
            </div>
        </main>
    );
}
