"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { Save, Store, Bell, ShieldCheck } from "lucide-react";
import AdminPage from "@/components/salon/admin/admin-page";
import { SALON_STORAGE_KEYS, salonRead, salonWrite } from "@/lib/salon/storage";

const schema = Yup.object({
    salonName: Yup.string().required("Salon name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().required("Phone is required"),
    address: Yup.string().required("Address is required"),
});

export default function AdminSettingsPage() {
    const [initial, setInitial] = useState({
        salonName: "MAISON ÉLAN",
        email: "hello@maisonelan.com",
        phone: "",
        address: "",
        bookingNotifications: true,
        enquiryNotifications: true,
    });

    useEffect(() => {
        const saved = salonRead<any>(SALON_STORAGE_KEYS.settings, {});
        setInitial((current) => ({ ...current, ...saved.adminProfile }));
    }, []);

    return (
        <AdminPage
            eyebrow="Workspace configuration"
            title="Settings"
            description="Manage your salon profile and workspace preferences."
        >
            <Formik
                enableReinitialize
                initialValues={initial}
                validationSchema={schema}
                onSubmit={(values, { setSubmitting }) => {
                    const saved = salonRead<any>(SALON_STORAGE_KEYS.settings, {});
                    salonWrite(SALON_STORAGE_KEYS.settings, {
                        ...saved,
                        adminProfile: values,
                    });
                    toast.success("Settings saved successfully");
                    setSubmitting(false);
                }}
            >
                {({ errors, touched, values, setFieldValue, isSubmitting }) => (
                    <Form className="space-y-5">
                        <section className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5 sm:p-7">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="rounded-xl bg-[#C9A77D]/10 p-3 text-[#C9A77D]"><Store size={19} /></div>
                                <div>
                                    <h2 className="font-serif text-2xl">Salon information</h2>
                                    <p className="mt-1 text-xs text-[#918579]">Your business contact details</p>
                                </div>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2">
                                {[
                                    ["salonName", "Salon name"],
                                    ["email", "Contact email"],
                                    ["phone", "Phone number"],
                                    ["address", "Salon address"],
                                ].map(([name, label]) => (
                                    <div key={name}>
                                        <label className="mb-2 block text-xs text-[#C6B7A7]">{label}</label>
                                        <Field name={name} className="w-full rounded-xl border border-white/10 bg-[#121110] px-4 py-3 text-sm text-[#F1E8DE] outline-none focus:border-[#C9A77D]" />
                                        {touched[name as keyof typeof touched] && errors[name as keyof typeof errors] && (
                                            <p className="mt-1 text-xs text-red-400">{String(errors[name as keyof typeof errors])}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5 sm:p-7">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="rounded-xl bg-[#C9A77D]/10 p-3 text-[#C9A77D]"><Bell size={19} /></div>
                                <div>
                                    <h2 className="font-serif text-2xl">Notifications</h2>
                                    <p className="mt-1 text-xs text-[#918579]">Demo notification preferences</p>
                                </div>
                            </div>
                            {[
                                ["bookingNotifications", "Booking notifications", "Receive updates for new and changed appointments."],
                                ["enquiryNotifications", "Customer enquiries", "Keep track of new customer messages."],
                            ].map(([name, label, description]) => (
                                <label key={name} className="flex cursor-pointer items-center justify-between gap-4 border-b border-white/[0.06] py-4 last:border-0">
                                    <span>
                                        <span className="block text-sm text-[#E4D8CB]">{label}</span>
                                        <span className="mt-1 block text-xs text-[#8F8377]">{description}</span>
                                    </span>
                                    <input
                                        type="checkbox"
                                        checked={Boolean(values[name as keyof typeof values])}
                                        onChange={(e) => setFieldValue(name, e.target.checked)}
                                        className="h-4 w-4 accent-[#C9A77D]"
                                    />
                                </label>
                            ))}
                        </section>

                        <div className="flex justify-end">
                            <button disabled={isSubmitting} className="flex items-center gap-2 rounded-xl bg-[#C9A77D] px-6 py-3.5 text-xs font-semibold text-[#211B15] disabled:opacity-50">
                                <Save size={16} /> Save settings
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>

            <div className="admin-card flex items-start gap-3 rounded-2xl border border-[#C9A77D]/15 bg-[#C9A77D]/[0.05] p-5">
                <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#C9A77D]" />
                <div>
                    <p className="text-sm font-medium text-[#D9C7B4]">Demo workspace security</p>
                    <p className="mt-1 text-xs leading-6 text-[#938579]">
                        This admin login uses LocalStorage and is intended for frontend demonstrations only. It does not provide production-grade authentication or access control.
                    </p>
                </div>
            </div>
        </AdminPage>
    );
}