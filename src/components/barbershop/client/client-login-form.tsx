
"use client";

import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useBarberClient } from "./client-provider";
import { loginClient } from "@/lib/barbershop/client-storage";
import { ArrowLeft, Scissors } from "lucide-react";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

export default function ClientLoginForm() {
    const router = useRouter();
    const { refreshUser } = useBarberClient();

    return (
        <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={schema}
            onSubmit={(values, helpers) => {
                try {
                    loginClient(values.email, values.password);
                    refreshUser();
                    toast.success("Welcome back!");
                    router.replace("/barbershop/client");
                } catch (error) {
                    toast.error(error instanceof Error ? error.message : "Login failed.");
                } finally {
                    helpers.setSubmitting(false);
                }
            }}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-5">
                    <label className="block text-xs font-bold uppercase tracking-widest text-[var(--client-muted)]">
                        Email Address
                        <Field name="email" type="email" autoComplete="email" placeholder="you@example.com" className="mt-2 w-full border border-[var(--client-border)] bg-[var(--client-bg)] px-4 py-4 text-sm text-[var(--client-text)] outline-none focus:border-[var(--client-primary)]" />
                        <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                    </label>

                    <label className="block text-xs font-bold uppercase tracking-widest text-[var(--client-muted)]">
                        Password
                        <Field name="password" type="password" autoComplete="current-password" placeholder="Enter your password" className="mt-2 w-full border border-[var(--client-border)] bg-[var(--client-bg)] px-4 py-4 text-sm text-[var(--client-text)] outline-none focus:border-[var(--client-primary)]" />
                        <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-500" />
                    </label>

                    <button disabled={isSubmitting} type="submit" className="w-full bg-[var(--client-primary)] px-6 py-4 text-sm font-bold uppercase tracking-widest text-white hover:opacity-85 disabled:opacity-50">
                        {isSubmitting ? "Signing In..." : "Sign In"}
                    </button>

                    <p className="text-center text-sm text-[var(--client-muted)]">
                        New to The Den? <Link href="/barbershop/client/signup" className="font-bold text-[var(--client-primary)]">Create Account</Link>
                    </p>
                </Form>
            )}
        </Formik>
    );
}
