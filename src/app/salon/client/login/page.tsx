"use client";

import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { loginClient } from "@/lib/salon/client-portal";
import { ArrowLeft, LockKeyhole, Mail } from "lucide-react";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

export default function SalonClientLogin() {
    const router = useRouter();

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#11100F] px-4 py-12 text-[#F4EEE6]">
            <div className="w-full max-w-[460px]">
                <Link href="/salon" className="mb-10 inline-flex items-center gap-2 text-xs text-[#A99D91] hover:text-[#E8C8A7]">
                    <ArrowLeft size={15} /> Back to Maison Élan
                </Link>

                <div className="rounded-3xl border border-white/10 bg-[#1A1816] p-7 shadow-2xl sm:p-10">
                    <p className="text-center font-serif text-2xl tracking-[0.16em] text-[#E8C8A7]">
                        MAISON ÉLAN
                    </p>
                    <p className="mt-2 text-center text-[10px] uppercase tracking-[0.3em] text-[#8F857B]">
                        Client Private Lounge
                    </p>

                    <div className="mb-8 mt-10 text-center">
                        <h1 className="font-serif text-3xl">Welcome back</h1>
                        <p className="mt-2 text-sm text-[#A79D93]">
                            Sign in to manage your appointments.
                        </p>
                    </div>

                    <Formik
                        initialValues={{ email: "", password: "" }}
                        validationSchema={schema}
                        onSubmit={(values, { setSubmitting }) => {
                            try {
                                loginClient(values.email, values.password);
                                toast.success("Welcome back!");
                                router.replace("/salon/client");
                            } catch (error) {
                                toast.error(error instanceof Error ? error.message : "Login failed");
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-5">
                                <label className="block">
                                    <span className="mb-2 block text-xs text-[#C9BDB1]">Email address</span>
                                    <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11100F] px-4">
                                        <Mail size={16} className="text-[#A68B72]" />
                                        <Field
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-[#716A63]"
                                        />
                                    </span>
                                    <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-400" />
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-xs text-[#C9BDB1]">Password</span>
                                    <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11100F] px-4">
                                        <LockKeyhole size={16} className="text-[#A68B72]" />
                                        <Field
                                            name="password"
                                            type="password"
                                            placeholder="Enter your password"
                                            className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-[#716A63]"
                                        />
                                    </span>
                                    <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-400" />
                                </label>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full rounded-xl bg-[#C49A75] py-3.5 text-sm font-semibold text-[#19130F] transition hover:bg-[#D4AD8C] disabled:opacity-60"
                                >
                                    {isSubmitting ? "Signing in..." : "Sign In"}
                                </button>
                            </Form>
                        )}
                    </Formik>

                    <p className="mt-7 text-center text-sm text-[#A79D93]">
                        New to Maison Élan?{" "}
                        <Link href="/salon/client/signup" className="text-[#E2BD98] hover:underline">
                            Create an account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}