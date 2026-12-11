
"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ShieldCheck,
    Scissors,
    Sparkles,
} from "lucide-react";
import { useBarberAdmin } from "./admin-provider";

const schema = Yup.object({
    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email address is required"),
    password: Yup.string().required("Password is required"),
});

export default function AdminLoginForm() {
    const router = useRouter();
    const { login } = useBarberAdmin();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#141516] px-4 py-8 text-[#F7F4F0] sm:px-6 lg:px-10">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#B8734E]/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#48272D]/30 blur-[130px]" />

            <div className="relative grid w-full max-w-[1150px] overflow-hidden rounded-sm border border-white/[0.09] bg-[#1C1D1F] shadow-2xl lg:min-h-[690px] lg:grid-cols-[1.05fr_0.95fr]">

                {/* LEFT BRAND SECTION */}
                <section className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.08] bg-[#202123] p-10 lg:flex xl:p-14">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(184,115,78,0.13),transparent_55%)]" />

                    <div className="pointer-events-none absolute -bottom-20 -right-24 select-none font-serif text-[390px] leading-none text-white/[0.025]">
                        G
                    </div>

                    {/* Brand */}
                    <Link href="/barbershop" className="relative z-10 flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center border border-[#B8734E]/60 bg-[#B8734E]/10 font-serif text-2xl text-[#D5A17F]">
                            GD
                        </div>

                        <div>
                            <h2 className="text-[13px] font-semibold tracking-[0.22em]">
                                THE GENTLEMEN'S DEN
                            </h2>
                            <p className="mt-2 text-[9px] tracking-[0.28em] text-[#B8734E]">
                                PRECISION. CHARACTER. CRAFT.
                            </p>
                        </div>
                    </Link>

                    {/* Main content */}
                    <div className="relative z-10 max-w-[480px] py-12">
                        <div className="mb-7 flex items-center gap-3 text-[10px] font-medium tracking-[0.25em] text-[#B8734E]">
                            <span className="h-px w-9 bg-[#B8734E]" />
                            THE ART OF GENTLEMANLY GROOMING
                        </div>

                        <h1 className="font-serif text-5xl font-normal leading-[1.13] text-[#F7F4F0] xl:text-[65px]">
                            Crafting
                            <br />
                            <span className="italic text-[#C58A69]">Confidence.</span>
                            <br />
                            One Cut at a Time.
                        </h1>

                        <p className="mt-8 max-w-[390px] text-[13px] leading-8 text-[#A8A4A0]">
                            A refined management experience for a refined grooming
                            destination. Manage your appointments, team and business
                            with complete precision.
                        </p>

                        <div className="mt-12 flex items-center gap-5 text-[#B8734E]">
                            <div className="h-px w-16 bg-[#B8734E]/60" />
                            <Scissors size={21} strokeWidth={1.2} />
                            <div className="h-px w-16 bg-[#B8734E]/60" />
                        </div>
                    </div>

                    {/* Bottom features */}
                    <div className="relative z-10 grid grid-cols-3 border-t border-white/[0.09] pt-7">
                        {[
                            ["01", "PRECISION"],
                            ["02", "CRAFTSMANSHIP"],
                            ["03", "CHARACTER"],
                        ].map(([number, label]) => (
                            <div key={number}>
                                <span className="block font-serif text-xl text-[#B8734E]">
                                    {number}
                                </span>
                                <span className="mt-2 block text-[9px] tracking-[0.17em] text-[#A8A4A0]">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* RIGHT LOGIN SECTION */}
                <section className="flex flex-col justify-between px-6 py-7 sm:px-10 sm:py-10 lg:px-12 xl:px-16">
                    {/* Top bar */}
                    <div className="flex items-center justify-between">
                        <Link
                            href="/barbershop"
                            className="group flex items-center gap-2 text-[11px] text-[#A8A4A0] transition hover:text-[#D5A17F]"
                        >
                            <ArrowLeft size={15} className="transition group-hover:-translate-x-1" />
                            Back to website
                        </Link>

                        <div className="flex items-center gap-2 rounded-full border border-[#72B69A]/20 bg-[#72B69A]/[0.06] px-3 py-2">
                            <ShieldCheck size={13} className="text-[#72B69A]" />
                            <span className="text-[9px] tracking-[0.12em] text-[#72B69A]">
                                ADMIN PORTAL
                            </span>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="mx-auto w-full max-w-[390px] py-12">
                        {/* Mobile logo */}
                        <Link href="/barbershop" className="mb-12 flex items-center gap-3 lg:hidden">
                            <div className="flex h-11 w-11 items-center justify-center border border-[#B8734E]/60 bg-[#B8734E]/10 font-serif text-xl text-[#D5A17F]">
                                GD
                            </div>
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.17em]">
                                    THE GENTLEMEN'S DEN
                                </p>
                                <p className="mt-1 text-[8px] tracking-[0.2em] text-[#B8734E]">
                                    PRECISION. CHARACTER. CRAFT.
                                </p>
                            </div>
                        </Link>

                        <div className="mb-5 flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#B8734E]">
                            <Sparkles size={13} />
                            YOUR WORKSPACE AWAITS
                        </div>

                        <h2 className="font-serif text-5xl font-normal leading-tight sm:text-[58px]">
                            Welcome
                            <br />
                            <span className="italic text-[#C58A69]">Back.</span>
                        </h2>

                        <p className="mt-5 text-[12px] leading-7 text-[#A8A4A0]">
                            Sign in to access your management dashboard and keep
                            everything running seamlessly.
                        </p>

                        <Formik
                            initialValues={{ email: "", password: "" }}
                            validationSchema={schema}
                            onSubmit={(values, { setSubmitting }) => {
                                if (
                                    values.email.trim().toLowerCase() ===
                                    "admin@gentlemensden.demo" &&
                                    values.password === "DenAdmin@123"
                                ) {
                                    login();
                                    toast.success("Welcome to your admin workspace");
                                    router.replace("/barbershop/admin");
                                } else {
                                    toast.error("Invalid email or password");
                                }

                                setSubmitting(false);
                            }}
                        >
                            {({ isSubmitting }) => (
                                <Form className="mt-9 space-y-6">
                                    {/* Email */}
                                    <div>
                                        <label
                                            htmlFor="admin-email"
                                            className="mb-3 block text-[10px] font-medium tracking-[0.13em] text-[#D5C4B2]"
                                        >
                                            EMAIL ADDRESS
                                        </label>

                                        <div className="group flex items-center border border-[#3A3838] bg-[#171819] transition focus-within:border-[#B8734E]">
                                            <Mail
                                                size={17}
                                                className="ml-4 shrink-0 text-[#817B76] transition group-focus-within:text-[#C58A69]"
                                            />
                                            <Field
                                                id="admin-email"
                                                name="email"
                                                type="email"
                                                autoComplete="username"
                                                placeholder="admin@example.com"
                                                className="w-full bg-transparent px-4 py-[15px] text-[12px] text-[#F7F4F0] outline-none placeholder:text-[#69645F]"
                                            />
                                        </div>

                                        <ErrorMessage
                                            name="email"
                                            component="p"
                                            className="mt-2 text-[10px] text-[#E28A80]"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div>
                                        <label
                                            htmlFor="admin-password"
                                            className="mb-3 block text-[10px] font-medium tracking-[0.13em] text-[#D5C4B2]"
                                        >
                                            PASSWORD
                                        </label>

                                        <div className="group flex items-center border border-[#3A3838] bg-[#171819] transition focus-within:border-[#B8734E]">
                                            <LockKeyhole
                                                size={17}
                                                className="ml-4 shrink-0 text-[#817B76] transition group-focus-within:text-[#C58A69]"
                                            />

                                            <Field
                                                id="admin-password"
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                autoComplete="current-password"
                                                placeholder="Enter your password"
                                                className="w-full bg-transparent px-4 py-[15px] text-[12px] text-[#F7F4F0] outline-none placeholder:text-[#69645F]"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="mr-4 text-[#817B76] transition hover:text-[#D5A17F]"
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                            >
                                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                            </button>
                                        </div>

                                        <ErrorMessage
                                            name="password"
                                            component="p"
                                            className="mt-2 text-[10px] text-[#E28A80]"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group flex w-full items-center justify-center gap-3 bg-[#B8734E] px-5 py-[16px] text-[11px] font-semibold tracking-[0.15em] text-white transition duration-300 hover:bg-[#C48560] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        SIGN IN TO DASHBOARD
                                        <ArrowRight
                                            size={16}
                                            className="transition duration-300 group-hover:translate-x-1"
                                        />
                                    </button>
                                </Form>
                            )}
                        </Formik>

                        {/* Demo credentials */}
                        <div className="mt-8 border border-[#B8734E]/20 bg-[#B8734E]/[0.045] p-4">
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-[9px] font-semibold tracking-[0.17em] text-[#C58A69]">
                                    DEMO ACCESS CREDENTIALS
                                </span>
                                <ShieldCheck size={14} className="text-[#B8734E]" />
                            </div>

                            <div className="space-y-2 text-[10px] text-[#A8A4A0]">
                                <p>
                                    Email:{" "}
                                    <span className="select-all text-[#F0E6DD]">
                                        admin@gentlemensden.demo
                                    </span>
                                </p>
                                <p>
                                    Password:{" "}
                                    <span className="select-all text-[#F0E6DD]">
                                        DenAdmin@123
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-center sm:flex-row sm:text-left">
                        <span className="text-[9px] tracking-[0.12em] text-[#716B66]">
                            © 2026 THE GENTLEMEN'S DEN
                        </span>
                        <span className="text-[9px] tracking-[0.12em] text-[#B8734E]">
                            PRECISION. CHARACTER. CRAFT.
                        </span>
                    </div>
                </section>
            </div>
        </main>
    );
}
