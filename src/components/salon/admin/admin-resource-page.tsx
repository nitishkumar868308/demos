"use client";

import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import {
    Plus, Search, Pencil, Trash2, X, Download, RefreshCw,
} from "lucide-react";
import AdminPage from "./admin-page";
import {
    ADMIN_MODULES,
    AdminModule,
    AdminRecord,
    getAdminRecords,
    addAdminRecord,
    updateAdminRecord,
    deleteAdminRecord,
} from "@/lib/salon/admin-portal";

export default function AdminResourcePage({
    module,
}: {
    module: AdminModule;
}) {
    const config = ADMIN_MODULES[module];
    const [records, setRecords] = useState<AdminRecord[]>([]);
    const [search, setSearch] = useState("");
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState<AdminRecord | null>(null);
    const [deleting, setDeleting] = useState<string | null>(null);

    function refresh() {
        setRecords(getAdminRecords(module));
    }

    useEffect(() => {
        refresh();
    }, [module]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return records;

        return records.filter((record) =>
            config.fields.some((field) =>
                String(record[field] ?? "").toLowerCase().includes(q)
            )
        );
    }, [records, search, config.fields]);

    const initialValues = Object.fromEntries(
        config.fields.map((field) => [field, editing?.[field] ?? ""])
    );

    const validationSchema = Yup.object(
        Object.fromEntries(
            config.fields.map((field) => [
                field,
                Yup.string().trim().required(`${field.replace(/([A-Z])/g, " $1")} is required`),
            ])
        )
    );

    function openCreate() {
        setEditing(null);
        setModal(true);
    }

    function openEdit(record: AdminRecord) {
        setEditing(record);
        setModal(true);
    }

    function confirmDelete(id: string) {
        deleteAdminRecord(module, id);
        setDeleting(null);
        refresh();
        toast.success("Record deleted");
    }

    function exportCSV() {
        const header = config.labels.join(",");
        const rows = filtered.map((record) =>
            config.fields.map((field) =>
                `"${String(record[field] ?? "").replace(/"/g, '""')}"`
            ).join(",")
        );
        const csv = [header, ...rows].join("\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `maison-elan-${module}.csv`;
        anchor.click();
        URL.revokeObjectURL(url);
        toast.success("CSV exported");
    }

    return (
        <AdminPage
            eyebrow="Salon management"
            title={config.title}
            description={config.description}
            action={
                <button onClick={openCreate} className="flex items-center justify-center gap-2 rounded-xl bg-[#C9A77D] px-5 py-3 text-xs font-semibold text-[#211B15] transition hover:bg-[#D8B991]">
                    <Plus size={16} /> Add new
                </button>
            }
        >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5">
                    <p className="text-xs text-[#95897D]">Total records</p>
                    <p className="mt-2 font-serif text-3xl">{records.length}</p>
                </div>
                <div className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5">
                    <p className="text-xs text-[#95897D]">Showing</p>
                    <p className="mt-2 font-serif text-3xl">{filtered.length}</p>
                </div>
                <div className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5">
                    <p className="text-xs text-[#95897D]">Last updated</p>
                    <p className="mt-3 text-sm">{new Date().toLocaleDateString("en-IN")}</p>
                </div>
            </div>

            <section className="admin-card overflow-hidden rounded-2xl border border-white/[0.07] bg-[#191816]">
                <div className="flex flex-col gap-3 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div>
                        <h2 className="font-serif text-xl">All {config.title}</h2>
                        <p className="mt-1 text-xs text-[#918579]">{filtered.length} records found</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black/10 px-3 sm:w-56">
                            <Search size={15} className="shrink-0 text-[#8D8175]" />
                            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search records..." className="w-full min-w-0 bg-transparent py-2.5 text-xs outline-none" />
                        </div>
                        <button onClick={refresh} title="Refresh" className="rounded-lg border border-white/10 p-2.5 text-[#BBAA99] hover:bg-white/5">
                            <RefreshCw size={15} />
                        </button>
                        <button onClick={exportCSV} className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#C9B9A8] hover:bg-white/5">
                            <Download size={15} /> Export
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                        <thead>
                            <tr className="bg-white/[0.025]">
                                {config.labels.map((label) => (
                                    <th key={label} className="px-5 py-4 text-[10px] font-semibold uppercase tracking-wider text-[#918579]">{label}</th>
                                ))}
                                <th className="px-5 py-4 text-right text-[10px] font-semibold uppercase tracking-wider text-[#918579]">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                            {filtered.map((record) => (
                                <tr key={record.id} className="transition hover:bg-white/[0.025]">
                                    {config.fields.map((field) => (
                                        <td key={field} className="max-w-[230px] truncate px-5 py-4 text-xs text-[#D2C5B8]">
                                            {String(record[field] ?? "—")}
                                        </td>
                                    ))}
                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => openEdit(record)} title="Edit" className="rounded-lg border border-white/10 p-2 text-[#C9A77D] hover:bg-[#C9A77D]/10">
                                                <Pencil size={14} />
                                            </button>
                                            <button onClick={() => setDeleting(record.id)} title="Delete" className="rounded-lg border border-white/10 p-2 text-red-300 hover:bg-red-400/10">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={config.fields.length + 1} className="px-5 py-16 text-center">
                                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A77D]/10 text-[#C9A77D]">
                                            <Search size={20} />
                                        </div>
                                        <p className="text-sm text-[#D4C6B7]">No records found</p>
                                        <p className="mt-1 text-xs text-[#8E8276]">Add a record or try a different search.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {modal && (
                <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
                    <div className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#1C1A18] shadow-2xl">
                        <div className="flex items-center justify-between border-b border-white/[0.08] p-5">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B9946C]">{editing ? "Update record" : "Create record"}</p>
                                <h3 className="mt-1 font-serif text-2xl">{editing ? "Edit" : "Add"} {config.title}</h3>
                            </div>
                            <button onClick={() => setModal(false)} className="rounded-lg p-2 text-[#A99B8D] hover:bg-white/5"><X size={19} /></button>
                        </div>

                        <Formik
                            enableReinitialize
                            initialValues={initialValues}
                            validationSchema={validationSchema}
                            onSubmit={(values, { setSubmitting }) => {
                                try {
                                    if (editing) {
                                        updateAdminRecord(module, editing.id, values);
                                        toast.success("Record updated");
                                    } else {
                                        addAdminRecord(module, values);
                                        toast.success("New record added");
                                    }
                                    setModal(false);
                                    setEditing(null);
                                    refresh();
                                } catch {
                                    toast.error("Unable to save record");
                                } finally {
                                    setSubmitting(false);
                                }
                            }}
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="grid gap-4 p-5 sm:grid-cols-2">
                                    {config.fields.map((field, index) => (
                                        <div key={field} className={field === "message" || field === "comment" ? "sm:col-span-2" : ""}>
                                            <label className="mb-2 block text-xs text-[#C6B7A7]">{config.labels[index]}</label>
                                            <Field
                                                name={field}
                                                as={field === "message" || field === "comment" ? "textarea" : "input"}
                                                rows={field === "message" || field === "comment" ? 4 : undefined}
                                                placeholder={`Enter ${config.labels[index].toLowerCase()}`}
                                                className="w-full rounded-xl border border-white/10 bg-[#121110] px-4 py-3 text-sm text-[#F1E8DE] outline-none transition placeholder:text-[#6E655C] focus:border-[#C9A77D]"
                                            />
                                            {touched[field] && errors[field] && <p className="mt-1 text-xs text-red-400">{String(errors[field])}</p>}
                                        </div>
                                    ))}
                                    <div className="flex justify-end gap-2 border-t border-white/[0.07] pt-4 sm:col-span-2">
                                        <button type="button" onClick={() => setModal(false)} className="rounded-xl border border-white/10 px-4 py-3 text-xs text-[#BDAE9E]">Cancel</button>
                                        <button disabled={isSubmitting} className="rounded-xl bg-[#C9A77D] px-5 py-3 text-xs font-semibold text-[#211B15] disabled:opacity-50">{isSubmitting ? "Saving..." : "Save record"}</button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            )}

            {deleting && (
                <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#1C1A18] p-6 shadow-2xl">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-400/10 text-red-300"><Trash2 size={19} /></div>
                        <h3 className="font-serif text-2xl">Delete this record?</h3>
                        <p className="mt-2 text-sm leading-6 text-[#9B8F83]">This action cannot be undone. The selected record will be removed from this demo workspace.</p>
                        <div className="mt-6 flex justify-end gap-2">
                            <button onClick={() => setDeleting(null)} className="rounded-xl border border-white/10 px-4 py-3 text-xs text-[#BDAE9E]">Cancel</button>
                            <button onClick={() => confirmDelete(deleting)} className="rounded-xl bg-red-500 px-4 py-3 text-xs font-semibold text-white">Delete record</button>
                        </div>
                    </div>
                </div>
            )}
        </AdminPage>
    );
}