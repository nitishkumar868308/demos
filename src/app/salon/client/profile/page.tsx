"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { getCurrentClient, updateClientProfile, SalonClientUser } from "@/lib/salon/client-portal";
import { Save, UserRound } from "lucide-react";

const schema = Yup.object({
    name: Yup.string().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number").required("Phone is required"),
});

export default function SalonClientProfile() {
    const [user, setUser] = useState<SalonClientUser | null>(null);

    useEffect(() => {
        setUser(getCurrentClient());
    }, []);

    if (!user) return null;

    return (
        <div className="mx-auto max-w-3xl space-y-7">
            <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#A68B72]">Personal information</p>
                <h1 className="mt-2 font-serif text-4xl">My Profile</h1>
                <p className="mt-2 text-sm text-[#A99E93]">Keep your contact information up to date.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1A1816] p-6 sm:p-8">
                <div className="mb-8 flex items-center gap-4 border-b border-white/10 pb-7">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#C49A75]/15 text-[#D5AE8B]"><UserRound size={27} /></span>
                    <div>
                        <h2 className="font-serif text-2xl">{user.name}</h2>
                        <p className="mt-1 text-xs text-[#938980]">Member since {new Date(user.createdAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
                    </div>
                </div>

                <Formik
                    enableReinitialize
                    initialValues={{ name: user.name, email: user.email, phone: user.phone }}
                    validationSchema={schema}
                    onSubmit={(values, { setSubmitting }) => {
                        try {
                            updateClientProfile(user.id, values);
                            setUser({ ...user, ...values });
                            toast.success("Profile updated successfully.");
                        } catch {
                            toast.error("Could not update your profile.");
                        } finally {
                            setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="grid gap-5 sm:grid-cols-2">
                            {[
                                { name: "name", label: "Full name", type: "text" },
                                { name: "email", label: "Email address", type: "email" },
                                { name: "phone", label: "Mobile number", type: "tel" },
                            ].map(({ name, label, type }) => (
                                <label key={name} className="block sm:col-span-1">
                                    <span className="mb-2 block text-xs text-[#C9BDB1]">{label}</span>
                                    <Field name={name} type={type} className="w-full rounded-xl border border-white/10 bg-[#11100F] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#C49A75]/60" />
                                    <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-400" />
                                </label>
                            ))}

                            <div className="sm:col-span-2">
                                <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-full bg-[#C49A75] px-6 py-3 text-xs font-semibold text-[#201710] hover:bg-[#D4AD8C] disabled:opacity-60">
                                    <Save size={15} /> {isSubmitting ? "Saving..." : "Save changes"}
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}