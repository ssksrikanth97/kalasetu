"use client";

import { useEffect, useState } from "react";
import styles from "./admin.module.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
    const { data: session, status } = useSession();
    const [pendingArtists, setPendingArtists] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedArtist, setSelectedArtist] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        } else if (status === "authenticated") {
            if (session.user.role !== "ADMIN") {
                router.push("/"); // Access denied
            } else {
                fetchPendingArtists();
            }
        }
    }, [status, session, router]);

    const fetchPendingArtists = async () => {
        try {
            const res = await fetch("/api/admin/artists?status=pending");
            if (res.ok) {
                const data = await res.json();
                setPendingArtists(data.artists || []);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (artistId: string) => {
        try {
            const res = await fetch("/api/admin/artists", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ artistId, action: "approve" })
            });

            if (res.ok) {
                setPendingArtists(prev => prev.filter(a => a.id !== artistId));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleReject = async (artistId: string) => {
        alert("Reject functionality not fully implemented in MVP");
    };

    if (status === "loading" || loading) return (
        <div className={styles.loading}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                <span>Loading Dashboard...</span>
            </div>
        </div>
    );

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Dashboard</h1>
                <p className={styles.subtitle} style={{ fontSize: "1rem", color: "#64748b", marginBottom: "2rem" }}>
                    Overview of your platform's performance.
                </p>
            </header>

            {/* Stats Grid */}
            <div className={styles.grid}>
                <div className={styles.statCard}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.statLabel}>Total Revenue</h3>
                    </div>
                    <div className={styles.statValue}>₹45,231.89</div>
                    <p className={styles.cardDescription}>+20.1% from last month</p>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.statLabel}>Pending Approvals</h3>
                    </div>
                    <div className={styles.statValue}>{pendingArtists.length}</div>
                    <p className={styles.cardDescription}>Artists awaiting verification</p>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.statLabel}>Active Bookings</h3>
                    </div>
                    <div className={styles.statValue}>12</div>
                    <p className={styles.cardDescription}>+2 since yesterday</p>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.statLabel}>Total Products</h3>
                    </div>
                    <div className={styles.statValue}>573</div>
                    <p className={styles.cardDescription}>Across 12 categories</p>
                </div>
            </div>

            <section className={styles.section}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Recent Artist Applications</h2>
                        <p className={styles.cardDescription}>Review and approve new artist registrations.</p>
                    </div>

                    {pendingArtists.length > 0 ? (
                        <div className={styles.list}>
                            {pendingArtists.map(artist => (
                                <div key={artist.id} className={styles.listItem}>
                                    <div className={styles.info}>
                                        <h3>{artist.name}</h3>
                                        <p style={{ fontSize: "0.875rem", color: "#64748b" }}>{artist.email}</p>
                                        <div className={styles.meta}>
                                            <span style={{
                                                display: "inline-block",
                                                background: "#f1f5f9",
                                                padding: "2px 8px",
                                                borderRadius: "4px",
                                                fontSize: "0.75rem",
                                                fontWeight: "500",
                                                marginRight: "8px"
                                            }}>
                                                {artist.artistProfile?.artForm || "Unknown Art"}
                                            </span>
                                            <span>
                                                {artist.artistProfile?.experience || 0} Years Exp.
                                            </span>
                                        </div>
                                    </div>
                                    <div className={styles.actions}>
                                        <button
                                            onClick={() => setSelectedArtist(artist)}
                                            className={`${styles.button} ${styles.viewBtn}`}
                                        >
                                            View Details
                                        </button>
                                        <button
                                            onClick={() => handleApprove(artist.id)}
                                            className={`${styles.button} ${styles.approveBtn}`}
                                        >
                                            Approve
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ padding: "3rem", textAlign: "center", color: "#64748b", background: "#f8fafc", borderRadius: "0.5rem", border: "1px dashed #e2e8f0" }}>
                            <p>No pending approvals. You're all caught up!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Artist Details Modal */}
            {selectedArtist && (
                <div className={styles.modalOverlay} onClick={() => setSelectedArtist(null)}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <header className={styles.modalHeader}>
                            <div>
                                <h2 className={styles.cardTitle}>{selectedArtist.name}</h2>
                                <p className={styles.cardDescription}>Applicant Details</p>
                            </div>
                            <button className={styles.closeModal} onClick={() => setSelectedArtist(null)}>✕</button>
                        </header>

                        <div className={styles.modalBody}>
                            <div className={styles.grid} style={{ gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "0" }}>
                                <div className={styles.modalRow}>
                                    <strong>Email</strong>
                                    <span>{selectedArtist.email}</span>
                                </div>
                                <div className={styles.modalRow}>
                                    <strong>Art Form</strong>
                                    <span>{selectedArtist.artistProfile?.artForm}</span>
                                </div>
                                <div className={styles.modalRow}>
                                    <strong>Experience</strong>
                                    <span>{selectedArtist.artistProfile?.experience} Years</span>
                                </div>
                                <div className={styles.modalRow}>
                                    <strong>Location</strong>
                                    <span>{selectedArtist.artistProfile?.location || "Mumbai, India"}</span>
                                </div>
                            </div>

                            <hr style={{ borderTop: "1px solid #e2e8f0" }} />

                            <div className={styles.modalRow}>
                                <strong>Bio</strong>
                                <p style={{ fontSize: "0.95rem", lineHeight: "1.6", color: "#334155" }}>
                                    {selectedArtist.artistProfile?.bio || "No biography provided."}
                                </p>
                            </div>
                        </div>

                        <footer className={styles.modalFooter}>
                            <button
                                onClick={() => { handleReject(selectedArtist.id); setSelectedArtist(null); }}
                                className={`${styles.button}`}
                                style={{ background: "transparent", color: "#ef4444", border: "1px solid #ef4444" }}
                            >
                                Reject Application
                            </button>
                            <button
                                onClick={() => { handleApprove(selectedArtist.id); setSelectedArtist(null); }}
                                className={`${styles.button} ${styles.approveBtn}`}
                            >
                                Approve Artist
                            </button>
                        </footer>
                    </div>
                </div>
            )}
        </div>
    );
}
