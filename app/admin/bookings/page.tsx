"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";

interface Booking {
    id: string;
    seekerName: string;
    artistName: string;
    startDate: string;
    status: string;
    totalPrice: string;
}

export default function AdminBookings() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await fetch("/api/admin/bookings");
                if (res.ok) {
                    const data = await res.json();
                    setBookings(data.bookings);
                }
            } catch (error) {
                console.error("Failed to fetch bookings", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) return <div className={styles.loading}>Loading bookings...</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Booking Management</h1>
            <div className={styles.section}>
                {bookings.length === 0 ? (
                    <p>No bookings found.</p>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
                                <th style={{ padding: "12px" }}>Client</th>
                                <th style={{ padding: "12px" }}>Artist</th>
                                <th style={{ padding: "12px" }}>Date</th>
                                <th style={{ padding: "12px" }}>Amount</th>
                                <th style={{ padding: "12px" }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => (
                                <tr key={booking.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                                    <td style={{ padding: "12px" }}>{booking.seekerName}</td>
                                    <td style={{ padding: "12px" }}>{booking.artistName}</td>
                                    <td style={{ padding: "12px" }}>{new Date(booking.startDate).toLocaleDateString()}</td>
                                    <td style={{ padding: "12px" }}>₹{booking.totalPrice}</td>
                                    <td style={{ padding: "12px" }}>
                                        <span style={{
                                            padding: "4px 8px",
                                            borderRadius: "4px",
                                            background: booking.status === "ACCEPTED" ? "#dcfce7" : "#fef9c3",
                                            color: booking.status === "ACCEPTED" ? "#166534" : "#854d0e",
                                            fontSize: "0.85rem"
                                        }}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
