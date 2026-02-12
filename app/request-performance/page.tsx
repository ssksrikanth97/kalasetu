"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function RequestPerformance() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        eventName: "",
        eventDate: "",
        venueLocation: "",
        danceForm: "",
        noOfArtists: "",
        specialRequests: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await fetch("/api/request-performance", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    eventName: formData.eventName,
                    eventDate: formData.eventDate,
                    venueLocation: formData.venueLocation,
                    danceForm: formData.danceForm,
                    numberOfArtists: formData.noOfArtists,
                    specialRequests: formData.specialRequests,
                }),
            });

            if (res.ok) {
                alert("Request submitted successfully! We will contact you soon.");
                router.push("/");
            } else {
                const data = await res.json();
                alert(data.error || "Submission failed. Please try again.");
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert("An unexpected error occurred.");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                {/* Header */}
                <header className={styles.header}>
                    <div className={styles.headerContent}>
                        <h1>Request a Performance</h1>
                        <p>Bring the magic of Indian Classical Arts to your venue</p>
                    </div>
                    <button className={styles.closeBtn} onClick={() => router.back()}>
                        ✕
                    </button>
                </header>

                {/* Form */}
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.stepIndicator}>
                        <div className={styles.stepNumber}>1</div>
                        <span className={styles.stepText}>Event Details</span>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                EVENT NAME <span className={styles.required}>*</span>
                            </label>
                            <input
                                type="text"
                                name="eventName"
                                className={styles.input}
                                placeholder="e.g. Annual Cultural Fest"
                                value={formData.eventName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                EVENT DATE <span className={styles.required}>*</span>
                            </label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}>📅</span>
                                <input
                                    type="date"
                                    name="eventDate"
                                    className={`${styles.input} ${styles.withIcon}`}
                                    value={formData.eventDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            VENUE LOCATION <span className={styles.required}>*</span>
                        </label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>📍</span>
                            <input
                                type="text"
                                name="venueLocation"
                                className={`${styles.input} ${styles.withIcon}`}
                                placeholder="Full address or City"
                                value={formData.venueLocation}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                DANCE FORM
                            </label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}>🎵</span>
                                <select
                                    name="danceForm"
                                    className={`${styles.input} ${styles.withIcon}`}
                                    value={formData.danceForm}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Style</option>
                                    <option value="bharatanatyam">Bharatanatyam</option>
                                    <option value="kathak">Kathak</option>
                                    <option value="odissi">Odissi</option>
                                    <option value="kathakali">Kathakali</option>
                                    <option value="kuchipudi">Kuchipudi</option>
                                    <option value="manipuri">Manipuri</option>
                                    <option value="mohiniyattam">Mohiniyattam</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                NO. OF ARTISTS <span className={styles.required}>*</span>
                            </label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}>👥</span>
                                <input
                                    type="number"
                                    name="noOfArtists"
                                    className={`${styles.input} ${styles.withIcon}`}
                                    placeholder=""
                                    value={formData.noOfArtists}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            REQUIRED ITEMS / SPECIAL REQUESTS
                        </label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>📦</span>
                            <textarea
                                name="specialRequests"
                                className={`${styles.input} ${styles.withIcon} ${styles.textarea}`}
                                placeholder="Describe stage setup, sound requirements, or specific items needed..."
                                value={formData.specialRequests}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <footer className={styles.footer}>
                        <button type="submit" className={styles.nextBtn}>
                            Next Step <span>→</span>
                        </button>
                    </footer>
                </form>
            </div>
        </div>
    );
}
