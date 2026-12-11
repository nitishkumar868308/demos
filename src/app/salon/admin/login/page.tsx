"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Scissors, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { adminLogin } from "@/lib/salon/admin-portal";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

export default function AdminLoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#11100F] px-4 py-12 text-[#F3E9DE]">
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#B9946C]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#B9946C]/10 blur-[100px]" />

            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#191715] shadow-2xl lg:grid-cols-2">
                <div className="relative hidden min-h-[640px] flex-col justify-between overflow-hidden bg-[#28211B] p-12 lg:flex">
                    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#C9A77D 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
                    <div className="relative flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A77D] text-[#211B15]">
                            <Scissors size={22} />
                        </div>
                        <div>
                            <p className="font-serif text-xl tracking-[0.14em]">MAISON ÉLAN</p>
                            <p className="text-[9px] tracking-[0.3em] text-[#BCA78F]">HAIR & BEAUTY STUDIO</p>
                        </div>
                    </div>

                    <div className="relative">
                        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#C9A77D]">The art of beauty</p>
                        <h1 className="font-serif text-5xl leading-[1.15]">
                            Beauty is an art.
                            <br />
                            <span className="italic text-[#C9A77D]">Manage it beautifully.</span>
                        </h1>
                        <p className="mt-6 max-w-sm text-sm leading-7 text-[#B9A99A]">
                            Your private workspace to manage appointments, clients, services and the people who make every experience special.
                        </p>
                    </div>

                    <div className="relative flex items-center gap-2 text-xs text-[#B9A99A]">
                        <ShieldCheck size={16} className="text-[#C9A77D]" />
                        Private salon management workspace
                    </div>
                </div>

                <div className="flex items-center justify-center p-7 sm:p-12">
                    <div className="w-full max-w-sm">
                        <div className="mb-9 lg:hidden">
                            <p className="font-serif text-xl tracking-[0.14em]">MAISON ÉLAN</p>
                            <p className="mt-1 text-[9px] tracking-[0.3em] text-[#B9946C]">ADMIN STUDIO</p>
                        </div>

                        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B9946C]">Welcome back</p>
                        <h2 className="mt-3 font-serif text-4xl">Admin sign in</h2>
                        <p className="mt-3 text-sm leading-6 text-[#9B8F83]">
                            Sign in to access your salon management dashboard.
                        </p>

                        <Formik
                            initialValues={{ email: "admin@maisonelan.com", password: "Admin@123" }}
                            validationSchema={schema}
                            onSubmit={(values, { setSubmitting }) => {
                                try {
                                    adminLogin(values.email, values.password);
                                    toast.success("Welcome to Maison Élan Admin");
                                    router.replace("/salon/admin");
                                } catch (error) {
                                    toast.error(error instanceof Error ? error.message : "Login failed");
                                } finally {
                                    setSubmitting(false);
                                }
                            }}
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="mt-8 space-y-5">
                                    <div>
                                        <label className="mb-2 block text-xs text-[#C8B8A8]">Email address</label>
                                        <Field
                                            name="email"
                                            type="email"
                                            placeholder="admin@maisonelan.com"
                                            className="w-full rounded-xl border border-white/10 bg-[#211F1C] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#C9A77D]"
                                        />
                                        {touched.email && errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs text-[#C8B8A8]">Password</label>
                                        <div className="relative">
                                            <Field
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Enter your password"
                                                className="w-full rounded-xl border border-white/10 bg-[#211F1C] px-4 py-3.5 pr-12 text-sm text-white outline-none transition focus:border-[#C9A77D]"
                                            />
                                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8F8377]">
                                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                            </button>
                                        </div>
                                        {touched.password && errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
                                    </div>

                                    <button
                                        disabled={isSubmitting}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9A77D] px-5 py-4 text-sm font-semibold text-[#211B15] transition hover:bg-[#D8B991] disabled:opacity-60"
                                    >
                                        {isSubmitting ? "Signing in..." : "Sign in to workspace"}
                                        <ArrowRight size={17} />
                                    </button>
                                </Form>
                            )}
                        </Formik>

                        <div className="mt-8 rounded-xl border border-[#C9A77D]/15 bg-[#C9A77D]/[0.06] p-4">
                            <p className="text-xs font-medium text-[#D5B58F]">Demo access</p>
                            <p className="mt-2 text-xs text-[#A99A8A]">admin@maisonelan.com</p>
                            <p className="mt-1 text-xs text-[#A99A8A]">Admin@123</p>
                        </div>
                        <p className="mt-7 text-center text-[10px] text-[#71675E]">MAISON ÉLAN · ADMINISTRATION</p>
                    </div>
                </div>
            </div>
        </main>
    );
}