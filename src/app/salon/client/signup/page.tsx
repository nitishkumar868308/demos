"use client";

import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { registerClient } from "@/lib/salon/client-portal";
import { ArrowLeft, UserRound, Mail, Phone, LockKeyhole } from "lucide-react";

const schema = Yup.object({
    name: Yup.string().min(2, "Name is too short").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number").required("Phone is required"),
    password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
    confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Confirm your password"),
});

export default function SalonClientSignup() {
    const router = useRouter();

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#11100F] px-4 py-12 text-[#F4EEE6]">
            <div className="w-full max-w-[500px]">
                <Link href="/salon" className="mb-8 inline-flex items-center gap-2 text-xs text-[#A99D91] hover:text-[#E8C8A7]">
                    <ArrowLeft size={15} /> Back to Maison Élan
                </Link>

                <div className="rounded-3xl border border-white/10 bg-[#1A1816] p-7 shadow-2xl sm:p-10">
                    <p className="text-center font-serif text-2xl tracking-[0.16em] text-[#E8C8A7]">MAISON ÉLAN</p>
                    <p className="mt-2 text-center text-[10px] uppercase tracking-[0.3em] text-[#8F857B]">Client Private Lounge</p>

                    <div className="mb-7 mt-9 text-center">
                        <h1 className="font-serif text-3xl">Create your account</h1>
                        <p className="mt-2 text-sm text-[#A79D93]">Your personal beauty experience starts here.</p>
                    </div>

                    <Formik
                        initialValues={{ name: "", email: "", phone: "", password: "", confirmPassword: "" }}
                        validationSchema={schema}
                        onSubmit={(values, { setSubmitting }) => {
                            try {
                                registerClient(values);
                                toast.success("Your account has been created!");
                                router.replace("/salon/client");
                            } catch (error) {
                                toast.error(error instanceof Error ? error.message : "Could not create account");
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-4">
                                {[
                                    { name: "name", label: "Full name", type: "text", placeholder: "Your full name", Icon: UserRound },
                                    { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", Icon: Mail },
                                    { name: "phone", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", Icon: Phone },
                                    { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters", Icon: LockKeyhole },
                                    { name: "confirmPassword", label: "Confirm password", type: "password", placeholder: "Re-enter password", Icon: LockKeyhole },
                                ].map(({ name, label, type, placeholder, Icon }) => (
                                    <label key={name} className="block">
                                        <span className="mb-2 block text-xs text-[#C9BDB1]">{label}</span>
                                        <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11100F] px-4">
                                            <Icon size={16} className="text-[#A68B72]" />
                                            <Field
                                                name={name}
                                                type={type}
                                                placeholder={placeholder}
                                                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#716A63]"
                                            />
                                        </span>
                                        <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-400" />
                                    </label>
                                ))}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="mt-2 w-full rounded-xl bg-[#C49A75] py-3.5 text-sm font-semibold text-[#19130F] transition hover:bg-[#D4AD8C] disabled:opacity-60"
                                >
                                    {isSubmitting ? "Creating account..." : "Create Account"}
                                </button>
                            </Form>
                        )}
                    </Formik>

                    <p className="mt-6 text-center text-sm text-[#A79D93]">
                        Already registered?{" "}
                        <Link href="/salon/client/login" className="text-[#E2BD98] hover:underline">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}