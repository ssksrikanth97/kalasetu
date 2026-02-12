"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./register.module.css";
import Link from "next/link";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "SEEKER",
    });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        if (res.ok) {
            router.push("/login?registered=true");
        } else {
            const data = await res.json();
            alert(data.error || "Registration failed");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                {/* Header */}
                <header className={styles.header}>
                    <div className={styles.headerContent}>
                        <h1>Join KalaSetu</h1>
                        <p>Become part of India's premier classical arts community</p>
                    </div>
                    <button className={styles.closeBtn} onClick={() => router.push("/")}>
                        ✕
                    </button>
                </header>

                {/* Form */}
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.stepIndicator}>
                        <div className={styles.stepNumber}>1</div>
                        <span className={styles.stepText}>Account Details</span>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            FULL NAME <span className={styles.required}>*</span>
                        </label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>👤</span>
                            <input
                                type="text"
                                name="name"
                                className={`${styles.input} ${styles.withIcon}`}
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            EMAIL ADDRESS <span className={styles.required}>*</span>
                        </label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>✉️</span>
                            <input
                                type="email"
                                name="email"
                                className={`${styles.input} ${styles.withIcon}`}
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            PASSWORD <span className={styles.required}>*</span>
                        </label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>🔒</span>
                            <input
                                type="password"
                                name="password"
                                className={`${styles.input} ${styles.withIcon}`}
                                placeholder="Minimum 8 characters"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            I AM A... <span className={styles.required}>*</span>
                        </label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>🎭</span>
                            <select
                                name="role"
                                className={`${styles.input} ${styles.withIcon} ${styles.select}`}
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="SEEKER">Seeker (Explorer/Client)</option>
                                <option value="ARTIST">Artist (Performer)</option>
                                <option value="INSTITUTE">Institute (School/Org)</option>
                            </select>
                        </div>
                    </div>

                    <footer className={styles.footer}>
                        <button type="submit" className={styles.nextBtn}>
                            Create Account <span>→</span>
                        </button>
                    </footer>

                    <div className={styles.loginLink}>
                        Already have an account? <Link href="/login">Sign in</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
