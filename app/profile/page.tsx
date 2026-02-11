"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import styles from "./profile.module.css";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState<any>({});
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        } else if (status === "authenticated") {
            fetchProfile();
        }
    }, [status, router]);

    const fetchProfile = async () => {
        const res = await fetch("/api/profile");
        if (res.ok) {
            const data = await res.json();
            const user = data.user;

            let initialData = { ...user };
            if (user.role === "ARTIST" && user.artistProfile) {
                initialData = { ...initialData, ...user.artistProfile };
            } else if (user.role === "INSTITUTE" && user.instituteProfile) {
                initialData = { ...initialData, ...user.instituteProfile };
            }
            setFormData(initialData);
        }
        setLoading(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");

        const res = await fetch("/api/profile", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        if (res.ok) {
            setMessage("Profile updated successfully!");
            router.refresh();
        } else {
            alert("Failed to update profile");
        }
    };

    if (loading) return <div className={styles.container}>Loading...</div>;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Your Profile</h1>
                <p className={styles.subtitle}>Manage your personal information and settings</p>
            </header>

            {message && <div className={styles.successMessage}>{message}</div>}

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Basic Info</h2>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Name</label>
                        <input
                            type="text"
                            value={session?.user?.name || ""}
                            disabled
                            className={`${styles.input} ${styles.disabled}`}
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Email</label>
                        <input
                            type="email"
                            value={session?.user?.email || ""}
                            disabled
                            className={`${styles.input} ${styles.disabled}`}
                        />
                    </div>
                </div>

                {formData.role === "ARTIST" && (
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Artist Details</h2>
                        <div className={styles.grid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Art Form</label>
                                <select
                                    name="artForm"
                                    value={formData.artForm || ""}
                                    onChange={handleChange}
                                    className={styles.select}
                                >
                                    <option value="">Select Art Form</option>
                                    <option value="Bharatanatyam">Bharatanatyam</option>
                                    <option value="Carnatic Music">Carnatic Music</option>
                                    <option value="Kathak">Kathak</option>
                                    <option value="Hindustani Music">Hindustani Music</option>
                                    <option value="Odissi">Odissi</option>
                                    <option value="Kuchipudi">Kuchipudi</option>
                                </select>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Experience (Years)</label>
                                <input
                                    type="number"
                                    name="experience"
                                    value={formData.experience || 0}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                        </div>
                        <div className={styles.grid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Price Per Hour (₹)</label>
                                <input
                                    type="number"
                                    name="pricePerHour"
                                    value={formData.pricePerHour || 0}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Travel Radius (km)</label>
                                <input
                                    type="number"
                                    name="travelRadius"
                                    value={formData.travelRadius || 0}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio || ""}
                                onChange={handleChange}
                                className={styles.textarea}
                                placeholder="Tell us about your artistic journey..."
                            />
                        </div>
                    </div>
                )}

                {formData.role === "INSTITUTE" && (
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Institute Details</h2>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Institute Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name || ""}
                                onChange={handleChange}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Description</label>
                            <textarea
                                name="description"
                                value={formData.description || ""}
                                onChange={handleChange}
                                className={styles.textarea}
                            />
                        </div>
                    </div>
                )}

                <button type="submit" className={styles.saveBtn}>Save Changes</button>
            </form>
        </div>
    );
}
