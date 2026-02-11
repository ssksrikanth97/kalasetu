"use client";

import { useEffect, useState } from "react";
import styles from "./bookings.module.css";
import { useSession } from "next-auth/react";

export default function BookingsPage() {
    const { data: session } = useSession();
    const [bookings, setBookings] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState("sent"); // sent | received
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, [activeTab]);

    const fetchBookings = async () => {
        setLoading(true);
        // TODO: Create this endpoint GET /api/bookings?type=sent|received
        const res = await fetch(`/api/bookings?type=${activeTab}`);
        if (res.ok) {
            const data = await res.json();
            setBookings(data.bookings || []);
        }
        setLoading(false);
    };

    const handleStatusUpdate = async (id: string, status: string) => {
        const res = await fetch(`/api/bookings/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status })
        });

        if (res.ok) {
            // Update local state
            setBookings(prev => prev.map(b =>
                b.id === id ? { ...b, status } : b
            ));
            alert(`Booking ${status.toLowerCase()} successfully`);
        } else {
            alert("Failed to update booking status");
        }
    };

    if (loading && bookings.length === 0) return <div className={styles.loading}>Loading bookings...</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>My Bookings</h1>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === "sent" ? styles.activeTab : ""}`}
                    onClick={() => setActiveTab("sent")}
                >
                    Sent Requests
                </button>
                {session?.user?.role === "ARTIST" && (
                    <button
                        className={`${styles.tab} ${activeTab === "received" ? styles.activeTab : ""}`}
                        onClick={() => setActiveTab("received")}
                    >
                        Received Requests
                    </button>
                )}
            </div>

            <div className={styles.bookingsList}>
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <div key={booking.id} className={styles.card}>
                            <div className={styles.cardInfo}>
                                <div className={styles.cardTitle}>
                                    {activeTab === "sent"
                                        ? `Booking with ${booking.artist.user.name}`
                                        : `Request from ${booking.seeker.name}`
                                    }
                                </div>
                                <div className={styles.cardDetails}>
                                    Date: {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                                </div>
                                <div className={styles.cardDetails}>
                                    Amount: ₹{booking.totalPrice}
                                </div>
                            </div>
                            <div className={styles.actions}>
                                <span className={`${styles.status} ${booking.status === "PENDING" ? styles.statusPending :
                                    booking.status === "ACCEPTED" ? styles.statusAccepted :
                                        styles.statusRejected
                                    }`}>
                                    {booking.status}
                                </span>

                                {activeTab === "received" && booking.status === "PENDING" && (
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        <button
                                            onClick={() => handleStatusUpdate(booking.id, "ACCEPTED")}
                                            className={`${styles.actionBtn} ${styles.acceptBtn}`}
                                        >
                                            Accept
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(booking.id, "REJECTED")}
                                            className={`${styles.actionBtn} ${styles.rejectBtn}`}
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className={styles.loading}>No bookings found.</div>
                )}
            </div>
        </div>
    );
}
