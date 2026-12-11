"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Plus, Search, Pencil, Trash2, CalendarDays, Users,
    Scissors, IndianRupee, X, Save, TrendingUp,
} from "lucide-react";
import {
    AdminAppointment,
    AdminRecord,
    AdminSettings,
    getAdminAppointments,
    getAdminRecords,
    saveAdminAppointments,
    saveAdminRecords,
    getAdminSettings,
    saveAdminSettings,
} from "@/lib/barbershop/admin-storage";

type Section =
    | "dashboard" | "appointments" | "customers" | "services"
    | "barbers" | "offers" | "gallery" | "reports" | "settings";

const sectionInfo: Record<Section, { title: string; subtitle: string }> = {
    dashboard: { title: "Dashboard", subtitle: "A clear view of your barbershop's performance." },
    appointments: { title: "Appointments", subtitle: "Manage bookings, schedules and appointment status." },
    customers: { title: "Customers", subtitle: "Your customer directory and booking history." },
    services: { title: "Services", subtitle: "Manage your service menu and pricing." },
    barbers: { title: "Our Barbers", subtitle: "Manage your team and barber profiles." },
    offers: { title: "Offers & Promotions", subtitle: "Create and manage customer offers." },
    gallery: { title: "Gallery", subtitle: "Manage the images displayed in your gallery." },
    reports: { title: "Reports & Analytics", subtitle: "Review appointments and revenue performance." },
    settings: { title: "Business Settings", subtitle: "Manage your business information and preferences." },
};

const collectionSections = ["services", "barbers", "offers", "gallery"] as const;
type Collection = (typeof collectionSections)[number];

const fieldSchema = Yup.object({
    name: Yup.string().trim().required("Name is required"),
    description: Yup.string().max(300, "Maximum 300 characters"),
    price: Yup.number().typeError("Enter a valid number").min(0).nullable(),
    duration: Yup.string(),
    category: Yup.string(),
    image: Yup.string().url("Enter a valid image URL").nullable(),
    status: Yup.string().required(),
});

const emptyRecord = {
    name: "",
    description: "",
    price: "",
    duration: "",
    category: "",
    image: "",
    status: "Active",
};

function money(value: number) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);
}

function getStatusClass(status?: string) {
    return (status || "Pending").toLowerCase();
}

function PageHeading({
    section,
    action,
}: {
    section: Section;
    action?: React.ReactNode;
}) {
    const info = sectionInfo[section];
    return (
        <div className="admin-page-heading">
            <div>
                <div className="admin-kicker">THE GENTLEMEN'S DEN / MANAGEMENT</div>
                <h1>{info.title}</h1>
                <p>{info.subtitle}</p>
            </div>
            {action}
        </div>
    );
}

function StatusPill({ status }: { status?: string }) {
    return (
        <span className={`admin-status ${getStatusClass(status)}`}>
            {status || "Pending"}
        </span>
    );
}

function RecordModal({
    type,
    record,
    onClose,
    onSave,
}: {
    type: Collection;
    record: AdminRecord | null;
    onClose: () => void;
    onSave: (values: typeof emptyRecord) => void;
}) {
    const labels: Record<Collection, string> = {
        services: "Service",
        barbers: "Barber",
        offers: "Offer",
        gallery: "Gallery Image",
    };

    const initialValues = record
        ? {
            name: record.name || "",
            description: String(record.description || ""),
            price: record.price === undefined ? "" : String(record.price),
            duration: String(record.duration || ""),
            category: String(record.category || ""),
            image: String(record.image || ""),
            status: String(record.status || "Active"),
        }
        : emptyRecord;

    const isGallery = type === "gallery";
    const isOffer = type === "offers";
    const isBarber = type === "barbers";

    return (
        <div className="admin-modal-backdrop" onMouseDown={onClose}>
            <div className="admin-modal" onMouseDown={(event) => event.stopPropagation()}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <h2>{record ? "Edit" : "Add"} {labels[type]}</h2>
                    <button className="admin-small-btn" onClick={onClose} type="button">
                        <X size={15} />
                    </button>
                </div>

                <Formik
                    initialValues={initialValues}
                    enableReinitialize
                    validationSchema={fieldSchema}
                    onSubmit={(values) => onSave(values)}
                >
                    {({ isSubmitting }) => (
                        <Form className="admin-form-grid">
                            <div className="admin-field full">
                                <label>{isGallery ? "Image Title" : `${labels[type]} Name`} *</label>
                                <Field name="name" className="admin-input" placeholder="Enter name" />
                                <ErrorMessage name="name" component="small" className="admin-field-error" />
                            </div>

                            <div className="admin-field full">
                                <label>Description</label>
                                <Field
                                    name="description"
                                    as="textarea"
                                    rows={3}
                                    className="admin-textarea"
                                    placeholder="Add a short description"
                                />
                                <ErrorMessage name="description" component="small" className="admin-field-error" />
                            </div>

                            {(type === "services" || isOffer) && (
                                <div className="admin-field">
                                    <label>{isOffer ? "Discount (%)" : "Price (₹)"}</label>
                                    <Field name="price" type="number" className="admin-input" placeholder="0" />
                                    <ErrorMessage name="price" component="small" className="admin-field-error" />
                                </div>
                            )}

                            {type === "services" && (
                                <div className="admin-field">
                                    <label>Duration</label>
                                    <Field name="duration" className="admin-input" placeholder="45 min" />
                                </div>
                            )}

                            <div className="admin-field">
                                <label>Category / Speciality</label>
                                <Field name="category" className="admin-input" placeholder="Category" />
                            </div>

                            {(isGallery || isBarber) && (
                                <div className="admin-field">
                                    <label>Image URL (Unsplash or HTTPS)</label>
                                    <Field name="image" className="admin-input" placeholder="https://images.unsplash.com/..." />
                                    <ErrorMessage name="image" component="small" className="admin-field-error" />
                                </div>
                            )}

                            <div className="admin-field">
                                <label>Status</label>
                                <Field as="select" name="status" className="admin-select">
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Published">Published</option>
                                    <option value="Draft">Draft</option>
                                </Field>
                            </div>

                            <div className="admin-field full">
                                <div className="admin-modal-actions">
                                    <button type="button" className="admin-btn secondary" onClick={onClose}>Cancel</button>
                                    <button type="submit" disabled={isSubmitting} className="admin-btn">
                                        <Save size={14} /> Save {labels[type]}
                                    </button>
                                </div>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

function DeleteModal({
    name,
    onClose,
    onConfirm,
}: {
    name: string;
    onClose: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="admin-modal-backdrop" onMouseDown={onClose}>
            <div className="admin-modal" onMouseDown={(e) => e.stopPropagation()}>
                <h2>Delete this item?</h2>
                <p className="admin-muted" style={{ fontSize: 12, lineHeight: 1.7 }}>
                    Are you sure you want to delete <strong>{name}</strong>? This action cannot be undone.
                </p>
                <div className="admin-modal-actions">
                    <button className="admin-btn secondary" onClick={onClose}>Keep Item</button>
                    <button className="admin-btn danger" onClick={onConfirm}>
                        <Trash2 size={14} /> Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function AdminWorkspace({ section }: { section: Section }) {
    const [ready, setReady] = useState(false);
    const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
    const [records, setRecords] = useState<AdminRecord[]>([]);
    const [settings, setSettings] = useState<AdminSettings>(getAdminSettings());
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [editing, setEditing] = useState<AdminRecord | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [deleting, setDeleting] = useState<AdminRecord | null>(null);

    const collection = collectionSections.includes(section as Collection)
        ? (section as Collection)
        : null;

    useEffect(() => {
        setAppointments(getAdminAppointments());
        if (collection) setRecords(getAdminRecords(collection));
        setSettings(getAdminSettings());
        setReady(true);
    }, [collection]);

    const refreshAppointments = () => {
        const latest = getAdminAppointments();
        setAppointments(latest);
    };

    const filteredAppointments = useMemo(() => {
        return appointments.filter((item) => {
            const text = `${item.name || ""} ${item.email || ""} ${item.phone || ""} ${item.service || ""} ${item.barber || ""}`.toLowerCase();
            const matchesSearch = text.includes(search.toLowerCase());
            const matchesStatus = statusFilter === "All" || item.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [appointments, search, statusFilter]);

    const filteredRecords = useMemo(() => {
        return records.filter((item) => {
            const text = `${item.name} ${item.description || ""} ${item.category || ""}`.toLowerCase();
            return text.includes(search.toLowerCase());
        });
    }, [records, search]);

    const saveRecord = (values: typeof emptyRecord) => {
        if (!collection) return;

        const nextRecord: AdminRecord = {
            id: editing?.id || `tgd-${collection}-${Date.now()}`,
            name: values.name.trim(),
            description: values.description,
            price: values.price === "" ? undefined : Number(values.price),
            duration: values.duration,
            category: values.category,
            image: values.image,
            status: values.status,
            createdAt: editing?.createdAt as string || new Date().toISOString(),
        };

        const updated = editing
            ? records.map((item) => item.id === editing.id ? nextRecord : item)
            : [nextRecord, ...records];

        saveAdminRecords(collection, updated);
        setRecords(updated);
        setModalOpen(false);
        setEditing(null);
        toast.success(editing ? "Record updated" : "New record added");
    };

    const removeRecord = () => {
        if (!collection || !deleting) return;
        const updated = records.filter((item) => item.id !== deleting.id);
        saveAdminRecords(collection, updated);
        setRecords(updated);
        setDeleting(null);
        toast.success("Record deleted");
    };

    const updateAppointment = (
        appointment: AdminAppointment,
        status: AdminAppointment["status"]
    ) => {
        const updated = appointments.map((item) =>
            item.id === appointment.id ? { ...item, status } : item
        );
        saveAdminAppointments(updated);
        setAppointments(updated);
        toast.success(`Appointment marked ${status}`);
    };

    if (!ready) {
        return <div className="admin-empty">Loading management data...</div>;
    }

    const pending = appointments.filter((a) => (a.status || "Pending") === "Pending").length;
    const confirmed = appointments.filter((a) => a.status === "Confirmed").length;
    const completed = appointments.filter((a) => a.status === "Completed").length;
    const revenue = appointments
        .filter((a) => a.status === "Completed")
        .reduce((sum, a) => {
            const service = getAdminRecords("services").find((s) => s.name === a.service);
            return sum + Number(service?.price || 0);
        }, 0);

    const uniqueCustomers = new Map<string, AdminAppointment>();
    appointments.forEach((a) => {
        const key = (a.email || a.phone || a.name || a.id).toLowerCase();
        if (!uniqueCustomers.has(key)) uniqueCustomers.set(key, a);
    });
    const customers = [...uniqueCustomers.values()].filter((customer) =>
        `${customer.name || ""} ${customer.email || ""} ${customer.phone || ""}`
            .toLowerCase().includes(search.toLowerCase())
    );

    const chartValues = [
        { label: "Pending", value: pending },
        { label: "Confirmed", value: confirmed },
        { label: "Completed", value: completed },
        { label: "Cancelled", value: appointments.filter((a) => a.status === "Cancelled").length },
    ];
    const chartMax = Math.max(1, ...chartValues.map((v) => v.value));

    const headingAction = collection ? (
        <button
            className="admin-btn"
            onClick={() => { setEditing(null); setModalOpen(true); }}
        >
            <Plus size={15} /> Add New
        </button>
    ) : undefined;

    if (section === "dashboard") {
        return (
            <>
                <PageHeading section={section} />
                <div className="admin-stat-grid">
                    <div className="admin-card">
                        <div className="admin-stat-label">Total Appointments</div>
                        <div className="admin-stat-value">{appointments.length}</div>
                        <div className="admin-stat-note">All recorded bookings</div>
                    </div>
                    <div className="admin-card">
                        <div className="admin-stat-label">Pending Requests</div>
                        <div className="admin-stat-value">{pending}</div>
                        <div className="admin-stat-note">Need your attention</div>
                    </div>
                    <div className="admin-card">
                        <div className="admin-stat-label">Total Customers</div>
                        <div className="admin-stat-value">{uniqueCustomers.size}</div>
                        <div className="admin-stat-note">Unique booking contacts</div>
                    </div>
                    <div className="admin-card">
                        <div className="admin-stat-label">Completed Revenue</div>
                        <div className="admin-stat-value" style={{ fontSize: 25 }}>{money(revenue)}</div>
                        <div className="admin-stat-note">Based on completed bookings</div>
                    </div>
                </div>

                <div className="admin-two-col">
                    <section className="admin-panel">
                        <h2 className="admin-section-title">Appointment Overview</h2>
                        <div className="admin-chart">
                            {chartValues.map((item) => (
                                <div className="admin-chart-item" key={item.label}>
                                    <div className="admin-chart-track">
                                        <div className="admin-chart-bar" style={{ height: `${(item.value / chartMax) * 100}%` }} />
                                    </div>
                                    <small>{item.label}</small>
                                    <strong style={{ fontSize: 11 }}>{item.value}</strong>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="admin-panel">
                        <h2 className="admin-section-title">Quick Overview</h2>
                        <div style={{ display: "grid", gap: 17 }}>
                            <div><span className="admin-muted">Active services</span><strong style={{ float: "right" }}>{getAdminRecords("services").filter((s) => s.status === "Active").length}</strong></div>
                            <div><span className="admin-muted">Active barbers</span><strong style={{ float: "right" }}>{getAdminRecords("barbers").filter((s) => s.status === "Active").length}</strong></div>
                            <div><span className="admin-muted">Active offers</span><strong style={{ float: "right" }}>{getAdminRecords("offers").filter((s) => s.status === "Active").length}</strong></div>
                            <div><span className="admin-muted">Gallery images</span><strong style={{ float: "right" }}>{getAdminRecords("gallery").length}</strong></div>
                        </div>
                    </section>
                </div>

                <section className="admin-panel">
                    <h2 className="admin-section-title">Recent Appointments</h2>
                    <AppointmentTable
                        appointments={[...appointments].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).slice(0, 5)}
                        onUpdate={updateAppointment}
                    />
                </section>
            </>
        );
    }

    if (section === "appointments") {
        return (
            <>
                <PageHeading section={section} />
                <div className="admin-panel">
                    <div className="admin-toolbar">
                        <input className="admin-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search appointments..." />
                        <select className="admin-select" style={{ width: 170 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                    <AppointmentTable appointments={filteredAppointments} onUpdate={updateAppointment} />
                </div>
            </>
        );
    }

    if (section === "customers") {
        return (
            <>
                <PageHeading section={section} />
                <div className="admin-panel">
                    <div className="admin-toolbar">
                        <input className="admin-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..." />
                        <span className="admin-muted" style={{ fontSize: 11 }}>{customers.length} customers</span>
                    </div>
                    <div className="admin-table-wrap">
                        <table className="admin-table">
                            <thead><tr><th>CUSTOMER</th><th>PHONE</th><th>EMAIL</th><th>BOOKINGS</th><th>LAST BOOKING</th></tr></thead>
                            <tbody>
                                {customers.map((customer, index) => {
                                    const count = appointments.filter((a) =>
                                        (a.email || a.phone || a.name) === (customer.email || customer.phone || customer.name)
                                    ).length;
                                    return (
                                        <tr key={`${customer.email}-${index}`}>
                                            <td><strong>{customer.name || "Guest Customer"}</strong></td>
                                            <td>{customer.phone || "—"}</td>
                                            <td>{customer.email || "—"}</td>
                                            <td>{count}</td>
                                            <td>{customer.date || "—"}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                        {customers.length === 0 && <div className="admin-empty">No customer records found. Customer details will appear when bookings are submitted.</div>}
                    </div>
                </div>
            </>
        );
    }

    if (collection) {
        const singular = {
            services: "service",
            barbers: "barber",
            offers: "offer",
            gallery: "gallery item",
        }[collection];

        return (
            <>
                <PageHeading section={section} action={headingAction} />

                <div className="admin-panel">
                    <div className="admin-toolbar">
                        <input className="admin-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${collection}...`} />
                        <span className="admin-muted" style={{ fontSize: 11 }}>{filteredRecords.length} records</span>
                    </div>

                    {collection === "gallery" ? (
                        <div className="admin-gallery-grid">
                            {filteredRecords.map((item) => (
                                <div className="admin-gallery-card" key={item.id}>
                                    {item.image ? (
                                        <Image
                                            src={String(item.image)}
                                            alt={item.name}
                                            width={500}
                                            height={300}
                                            className="admin-gallery-image"
                                            unoptimized
                                        />
                                    ) : (
                                        <div className="admin-gallery-image" style={{ background: "var(--admin-elevated)" }} />
                                    )}
                                    <div className="admin-gallery-info">
                                        <strong>{item.name}</strong>
                                        <small>{item.category || "Uncategorised"} · {item.status}</small>
                                        <div className="admin-actions" style={{ marginTop: 12 }}>
                                            <button className="admin-small-btn" onClick={() => { setEditing(item); setModalOpen(true); }}><Pencil size={13} /> Edit</button>
                                            <button className="admin-small-btn" onClick={() => setDeleting(item)}><Trash2 size={13} /> Delete</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {filteredRecords.length === 0 && <div className="admin-empty">No gallery items yet.</div>}
                        </div>
                    ) : (
                        <div className="admin-table-wrap">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>NAME</th>
                                        <th>{collection === "services" ? "PRICE" : "CATEGORY"}</th>
                                        <th>{collection === "services" ? "DURATION" : "DETAILS"}</th>
                                        <th>STATUS</th>
                                        <th>ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredRecords.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <strong>{item.name}</strong>
                                                {item.description && <div className="admin-muted" style={{ fontSize: 10, marginTop: 5 }}>{item.description}</div>}
                                            </td>
                                            <td>{collection === "services" ? money(Number(item.price || 0)) : item.category || "—"}</td>
                                            <td>{collection === "services" ? item.duration || "—" : item.duration || "—"}</td>
                                            <td><StatusPill status={String(item.status || "Active")} /></td>
                                            <td>
                                                <div className="admin-actions">
                                                    <button className="admin-small-btn" onClick={() => { setEditing(item); setModalOpen(true); }}><Pencil size={13} /></button>
                                                    <button className="admin-small-btn" onClick={() => setDeleting(item)}><Trash2 size={13} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredRecords.length === 0 && <div className="admin-empty">No {singular} found. Add your first record.</div>}
                        </div>
                    )}
                </div>

                {modalOpen && (
                    <RecordModal
                        type={collection}
                        record={editing}
                        onClose={() => { setModalOpen(false); setEditing(null); }}
                        onSave={saveRecord}
                    />
                )}
                {deleting && (
                    <DeleteModal
                        name={deleting.name}
                        onClose={() => setDeleting(null)}
                        onConfirm={removeRecord}
                    />
                )}
            </>
        );
    }

    if (section === "reports") {
        return (
            <>
                <PageHeading section={section} />
                <div className="admin-stat-grid">
                    <div className="admin-card"><div className="admin-stat-label">Total Bookings</div><div className="admin-stat-value">{appointments.length}</div></div>
                    <div className="admin-card"><div className="admin-stat-label">Completed</div><div className="admin-stat-value">{completed}</div></div>
                    <div className="admin-card"><div className="admin-stat-label">Confirmation Rate</div><div className="admin-stat-value">{appointments.length ? Math.round(((confirmed + completed) / appointments.length) * 100) : 0}%</div></div>
                    <div className="admin-card"><div className="admin-stat-label">Estimated Completed Revenue</div><div className="admin-stat-value" style={{ fontSize: 23 }}>{money(revenue)}</div></div>
                </div>
                <section className="admin-panel">
                    <h2 className="admin-section-title">Appointment Status Breakdown</h2>
                    {chartValues.map((item) => (
                        <div key={item.label} style={{ marginBottom: 19 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 8 }}>
                                <span>{item.label}</span><strong>{item.value}</strong>
                            </div>
                            <div style={{ height: 7, background: "var(--admin-elevated)", borderRadius: 10, overflow: "hidden" }}>
                                <div style={{ width: `${(item.value / Math.max(1, appointments.length)) * 100}%`, height: "100%", background: "var(--admin-primary)" }} />
                            </div>
                        </div>
                    ))}
                </section>
                <section className="admin-panel">
                    <h2 className="admin-section-title">Service Performance</h2>
                    <div className="admin-table-wrap">
                        <table className="admin-table">
                            <thead><tr><th>SERVICE</th><th>BOOKINGS</th><th>PRICE</th><th>COMPLETED REVENUE</th></tr></thead>
                            <tbody>
                                {getAdminRecords("services").map((service) => {
                                    const related = appointments.filter((a) => a.service === service.name);
                                    const done = related.filter((a) => a.status === "Completed").length;
                                    return <tr key={service.id}><td>{service.name}</td><td>{related.length}</td><td>{money(Number(service.price || 0))}</td><td>{money(done * Number(service.price || 0))}</td></tr>;
                                })}
                            </tbody>
                        </table>
                    </div>
                </section>
                <button className="admin-btn secondary" onClick={() => {
                    const rows = [
                        ["Appointment ID", "Customer", "Service", "Barber", "Date", "Time", "Status"],
                        ...appointments.map((a) => [a.id, a.name, a.service, a.barber, a.date, a.time, a.status]),
                    ];
                    const csv = rows.map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
                    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
                    const anchor = document.createElement("a");
                    anchor.href = url;
                    anchor.download = "gentlemens-den-appointments.csv";
                    anchor.click();
                    URL.revokeObjectURL(url);
                    toast.success("Report exported");
                }}>
                    <TrendingUp size={15} /> Export Appointment CSV
                </button>
            </>
        );
    }

    if (section === "settings") {
        return (
            <>
                <PageHeading section={section} />
                <Formik
                    initialValues={settings}
                    enableReinitialize
                    onSubmit={(values) => {
                        saveAdminSettings(values);
                        setSettings(values);
                        toast.success("Business settings saved");
                    }}
                >
                    {({ values, setFieldValue, isSubmitting }) => (
                        <Form className="admin-panel">
                            <h2 className="admin-section-title">Business Information</h2>
                            <div className="admin-settings-grid">
                                {([
                                    ["businessName", "Business Name"],
                                    ["tagline", "Tagline"],
                                    ["email", "Business Email"],
                                    ["phone", "Phone Number"],
                                    ["address", "Business Address"],
                                    ["currency", "Currency Code"],
                                    ["openingTime", "Opening Time"],
                                    ["closingTime", "Closing Time"],
                                ] as const).map(([name, label]) => (
                                    <div className="admin-field" key={name}>
                                        <label>{label}</label>
                                        <Field name={name} className="admin-input" />
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: 23 }}>
                                <label className="admin-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={values.allowOnlineBooking}
                                        onChange={(e) => setFieldValue("allowOnlineBooking", e.target.checked)}
                                    />
                                    Allow online booking on the public website
                                </label>
                            </div>
                            <div style={{ marginTop: 25 }}>
                                <button className="admin-btn" type="submit" disabled={isSubmitting}>
                                    <Save size={15} /> Save Settings
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
                <div className="admin-panel">
                    <h2 className="admin-section-title">Admin Workspace</h2>
                    <p className="admin-muted" style={{ fontSize: 12, lineHeight: 1.8 }}>
                        Admin account is running in frontend demo mode. For production, replace the demo login with secure server-side authentication, role permissions and a database.
                    </p>
                </div>
            </>
        );
    }

    return null;
}

function AppointmentTable({
    appointments,
    onUpdate,
}: {
    appointments: AdminAppointment[];
    onUpdate: (appointment: AdminAppointment, status: AdminAppointment["status"]) => void;
}) {
    if (!appointments.length) {
        return <div className="admin-empty">No appointments found. New website bookings will appear here.</div>;
    }

    return (
        <div className="admin-table-wrap">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>CUSTOMER</th><th>SERVICE</th><th>BARBER</th><th>DATE / TIME</th><th>STATUS</th><th>UPDATE</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map((appointment) => (
                        <tr key={appointment.id}>
                            <td>
                                <strong>{appointment.name || "Guest"}</strong>
                                <div className="admin-muted" style={{ fontSize: 10, marginTop: 4 }}>{appointment.phone || appointment.email || "No contact"}</div>
                            </td>
                            <td>{appointment.service || "—"}</td>
                            <td>{appointment.barber || "Any barber"}</td>
                            <td>{appointment.date || "—"}<div className="admin-muted" style={{ marginTop: 4 }}>{appointment.time || ""}</div></td>
                            <td><StatusPill status={appointment.status} /></td>
                            <td>
                                <select
                                    className="admin-select"
                                    style={{ minWidth: 120, padding: "8px" }}
                                    value={appointment.status || "Pending"}
                                    onChange={(e) => onUpdate(appointment, e.target.value as AdminAppointment["status"])}
                                >
                                    {["Pending", "Confirmed", "Completed", "Cancelled"].map((status) => <option key={status}>{status}</option>)}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}