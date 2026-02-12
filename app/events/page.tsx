
"use client";

import { useEffect, useState } from "react";
import styles from "./events.module.css";
import Link from "next/link";
import Image from "next/image";

// Mock Events for now
const MOCK_EVENTS = [
    {
        id: "evt_1",
        title: "Swara Sandhya - Evening of Ragas",
        artist: "Pt. Vishwa Mohan Bhatt",
        date: "March 15, 2026",
        time: "6:00 PM",
        venue: "NCPA, Mumbai",
        price: "₹500",
        image: "/hero-bg.png",
        category: "Music"
    },
    {
        id: "evt_2",
        title: "Nritya Utsav - Celebrating Classical Dance",
        artist: "Sonal Mansingh",
        date: "April 2, 2026",
        time: "5:30 PM",
        venue: "Siri Fort Auditorium, Delhi",
        price: "₹750",
        image: "/dance.png",
        category: "Dance"
    },
    {
        id: "evt_3",
        title: "Rhythm of Divine - Tabla Solo",
        artist: "Zakir Hussain",
        date: "April 10, 2026",
        time: "7:00 PM",
        venue: "Shanmukhananda Hall, Mumbai",
        price: "₹1200",
        image: "/hero-bg.png",
        category: "Music"
    },
    {
        id: "evt_4",
        title: "Kathak Workshop & Performance",
        artist: "Pt. Birju Maharaj Foundation",
        date: "May 5, 2026",
        time: "10:00 AM",
        venue: "Kalakshetra, Chennai",
        price: "₹300",
        image: "/dance.png",
        category: "Workshop"
    }
];

export default function EventsPage() {
    const [events, setEvents] = useState<any[]>(MOCK_EVENTS);
    const [filter, setFilter] = useState("All");

    const filteredEvents = filter === "All"
        ? events
        : events.filter(e => e.category === filter);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Upcoming Events</h1>
                <p className={styles.subtitle}>Experience the magic of live classical performances.</p>

                <div className={styles.filters}>
                    {["All", "Music", "Dance", "Workshop"].map(cat => (
                        <button
                            key={cat}
                            className={`${styles.filterBtn} ${filter === cat ? styles.active : ""}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            <div className={styles.grid}>
                {filteredEvents.map(event => (
                    <div key={event.id} className={styles.card}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <div className={styles.dateOverlay}>
                                <span>{event.date.split(" ")[0]}</span>
                                <b>{event.date.split(" ")[1].replace(",", "")}</b>
                            </div>
                        </div>
                        <div className={styles.content}>
                            <span className={styles.category}>{event.category}</span>
                            <h3 className={styles.cardTitle}>{event.title}</h3>
                            <p className={styles.artist}>by {event.artist}</p>

                            <div className={styles.details}>
                                <div className={styles.detailItem}>
                                    <span>📍 {event.venue}</span>
                                </div>
                                <div className={styles.detailItem}>
                                    <span>⏰ {event.time}</span>
                                </div>
                            </div>

                            <div className={styles.footer}>
                                <span className={styles.price}>{event.price}</span>
                                <button className={styles.bookBtn}>Book Tickets</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
