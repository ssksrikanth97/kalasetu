import Link from "next/link";
import styles from "./ArtistCard.module.css";

interface ArtistProps {
    id: string;
    name: string | null;
    image: string | null;
    artForm: string;
    experience: number | null;
    pricePerHour: number | null;
    bio?: string | null;
}

export default function ArtistCard({ artist }: { artist: ArtistProps }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {/* Placeholder for now if no image */}
                <div className={styles.avatar}>
                    {artist.name ? artist.name[0].toUpperCase() : "A"}
                </div>
            </div>
            <div className={styles.content}>
                <h3 className={styles.name}>{artist.name || "Artist"}</h3>
                <p className={styles.artForm}>{artist.artForm}</p>

                <div className={styles.details}>
                    {artist.experience && (
                        <span className={styles.experience}>{artist.experience} Yrs Exp</span>
                    )}
                    {artist.pricePerHour && (
                        <span className={styles.price}>₹{artist.pricePerHour}/hr</span>
                    )}
                </div>

                <Link href={`/artists/${artist.id}`} className={styles.button}>
                    View Profile
                </Link>
            </div>
        </div>
    );
}
