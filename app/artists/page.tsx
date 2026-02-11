"use client";

import { useEffect, useState } from "react";
import ArtistCard from "@/components/artists/ArtistCard";
import styles from "./page.module.css";

export default function ArtistsPage() {
    const [artists, setArtists] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchArtists();
    }, []);

    const fetchArtists = async (artForm?: string) => {
        setLoading(true);
        let url = "/api/artists";
        if (artForm) {
            url += `?artForm=${artForm}`;
        }
        const res = await fetch(url);
        if (res.ok) {
            const data = await res.json();
            setArtists(data.artists || []);
        }
        setLoading(false);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchArtists(searchTerm);
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Find Artists</h1>
                <p className={styles.subtitle}>Discover talended performers for your next event</p>

                <form onSubmit={handleSearch} className={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Search by Art Form (e.g. Bharatanatyam)"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                    <button type="submit" className={styles.searchBtn}>Search</button>
                </form>
            </header>

            {loading ? (
                <div className={styles.loading}>Loading artists...</div>
            ) : (
                <div className={styles.grid}>
                    {artists.length > 0 ? (
                        artists.map((artist) => (
                            <ArtistCard key={artist.id} artist={artist} />
                        ))
                    ) : (
                        <div className={styles.noResults}>No artists found. Try a different search.</div>
                    )}
                </div>
            )}
        </div>
    );
}
