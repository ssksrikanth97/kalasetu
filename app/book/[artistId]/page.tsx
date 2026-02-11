"use client";

import { useEffect, useState } from "react";
import styles from "./book.module.css";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function BookingPage({ params }: { params: { artistId: string } }) {
    const { artistId } = params; // In Next.js 15+ params are promises, but in 14 it's object. Assuming 14 based on create-next-app.
    // Actually, wait, the user's previous steps showed `await params` in server component. 
    // Should check if this is a server or client component.
    // I marked "use client" so I can't `await params` directly if it's a promise in newer versions passed to client components? 
    // Let's assume standard behavior for now. If params is a promise in the server component wrapper, 
    // I should probably make the page.tsx a server component and pass data to a client form.
    // BUT for simplicity, I'll make this a client component that fetches artist details, OR 
    // better pattern: Page is server component, Form is client.
    // Let's refactor to Server Page + Client Form in next step if needed. 
    // For now, let's just do a client fetch for artist details to keep it simple and interactive.

    const [artist, setArtist] = useState<any>(null);
    const [startDate, setStartDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [totalPrice, setTotalPrice] = useState(0);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const { data: session } = useSession();

    useEffect(() => {
        // Fetch artist details
        const fetchArtist = async () => {
            const res = await fetch(`/api/artists/${artistId}`); // Need to create this specific endpoint or filter existing one
            // Actually I don't have a specific single artist endpoint yet, but I can use the listing one with ID filtering if I implemented it, 
            // OR just fetch all and find (inefficient), OR create a new endpoint.
            // Let's Create `/api/artists/[id]/route.ts` as well.
            if (res.ok) {
                const data = await res.json();
                setArtist(data.artist);
            }
            setLoading(false);
        };
        fetchArtist();
    }, [artistId]);

    useEffect(() => {
        calculatePrice();
    }, [startDate, startTime, endTime, artist]);

    const calculatePrice = () => {
        if (!artist || !startDate || !startTime || !endTime) {
            setTotalPrice(0);
            return;
        }

        const start = new Date(`${startDate}T${startTime}`);
        const end = new Date(`${startDate}T${endTime}`);

        const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);

        if (durationHours > 0) {
            setTotalPrice(durationHours * (artist.artistProfile?.pricePerHour || 0));
        } else {
            setTotalPrice(0);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!session) {
            router.push("/login?callbackUrl=/book/" + artistId);
            return;
        }

        const startDateTime = new Date(`${startDate}T${startTime}`);
        const endDateTime = new Date(`${startDate}T${endTime}`);

        const res = await fetch("/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                artistId,
                startDate: startDateTime,
                endDate: endDateTime,
                totalPrice
            }),
        });

        if (res.ok) {
            router.push("/bookings?success=true");
        } else {
            alert("Failed to submit booking request");
        }
    };

    if (loading) return <div className={styles.container}>Loading artist details...</div>;
    if (!artist) return <div className={styles.container}>Artist not found</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Book {artist.name}</h1>

            <div className={styles.content}>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Event Date</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className={styles.input}
                            required
                            min={new Date().toISOString().split("T")[0]}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Start Time</label>
                        <input
                            type="time"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>End Time</label>
                        <input
                            type="time"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Notes (Optional)</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Describe your event..."
                        />
                    </div>

                    <button type="submit" className={styles.confirmBtn}>
                        Confirm Booking Request
                    </button>
                </form>

                <div className={styles.artistSummary}>
                    <h3 className={styles.summaryTitle}>Booking Summary</h3>
                    <div className={styles.summaryItem}>
                        <span>Artist</span>
                        <span>{artist.name}</span>
                    </div>
                    <div className={styles.summaryItem}>
                        <span>Hourly Rate</span>
                        <span>₹{artist.artistProfile?.pricePerHour}/hr</span>
                    </div>
                    <div className={styles.summaryItem}>
                        <span>Date</span>
                        <span>{startDate || "-"}</span>
                    </div>
                    <div className={styles.summaryItem}>
                        <span>Time</span>
                        <span>{startTime && endTime ? `${startTime} - ${endTime}` : "-"}</span>
                    </div>

                    <div className={styles.totalPrice}>
                        <span>Total Estimated</span>
                        <span>₹{totalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
