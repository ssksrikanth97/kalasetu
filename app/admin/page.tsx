"use client";

import { useEffect, useState } from "react";
import styles from "./admin.module.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
    const { data: session, status } = useSession();
    const [pendingArtists, setPendingArtists] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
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
        const res = await fetch("/api/admin/artists?status=pending");
        if (res.ok) {
            const data = await res.json();
            setPendingArtists(data.artists || []);
        }
        setLoading(false);
    };

    const handleApprove = async (artistId: string) => {
        const res = await fetch("/api/admin/artists", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ artistId, action: "approve" })
        });

        if (res.ok) {
            setPendingArtists(prev => prev.filter(a => a.id !== artistId));
            alert("Artist approved!");
        }
    };

    const handleReject = async (artistId: string) => {
        // Implement reject logic (maybe delete profile or set status)
        alert("Reject functionality not fully implemented in MVP");
    };

    if (status === "loading" || loading) return <div className={styles.loading}>Loading admin panel...</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Admin Dashboard</h1>

            <section className={styles.section}>
                <h2 className={styles.subtitle}>Pending Artist Approvals</h2>

                {pendingArtists.length > 0 ? (
                    <div className={styles.list}>
                        {pendingArtists.map(artist => (
                            <div key={artist.id} className={styles.card}>
                                <div className={styles.info}>
                                    <h3>{artist.name}</h3>
                                    <p>{artist.email}</p>
                                    <p className={styles.meta}>
                                        Art Form: {artist.artistProfile?.artForm || "N/A"} |
                                        Exp: {artist.artistProfile?.experience} years
                                    </p>
                                </div>
                                <div className={styles.actions}>
                                    <button onClick={() => handleApprove(artist.id)} className={styles.approveBtn}>Approve</button>
                                    <button onClick={() => handleReject(artist.id)} className={styles.rejectBtn}>Reject</button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No pending approvals.</p>
                )}
            </section>
        </div>
    );
}
