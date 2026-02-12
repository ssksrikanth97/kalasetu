"use client";

import { signIn } from "next-auth/react";
import styles from "./login.module.css";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await signIn("credentials", {
            email: formData.email,
            password: formData.password,
            redirect: false,
        });

        if (result?.ok) {
            try {
                // Fetch the user's role by requesting the session
                const res = await fetch("/api/auth/session");
                const session = await res.json();

                if (session?.user?.role === "ADMIN") {
                    window.location.href = "/admin";
                } else {
                    window.location.href = "/";
                }
            } catch (error) {
                console.error("Redirect error:", error);
                window.location.href = "/";
            }
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                {/* Header */}
                <header className={styles.header}>
                    <div className={styles.headerContent}>
                        <h1>Welcome Back</h1>
                        <p>Sign in to continue your journey with KalaSetu</p>
                    </div>
                </header>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>EMAIL ADDRESS</label>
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
                        <label className={styles.label}>PASSWORD</label>
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>🔒</span>
                            <input
                                type="password"
                                name="password"
                                className={`${styles.input} ${styles.withIcon}`}
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className={styles.signInBtn}>
                        Sign In <span>→</span>
                    </button>

                    <div className={styles.divider}>
                        <span>or continue with</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => signIn("google", { callbackUrl: "/" })}
                        className={styles.googleBtn}
                    >
                        <span className={styles.googleIcon}>G</span> Google
                    </button>

                    {/* Registration link removed as per request */}

                </form>
            </div>
        </div>
    );
}
