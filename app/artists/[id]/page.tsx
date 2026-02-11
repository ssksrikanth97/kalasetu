import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ArtistDetailPage({ params }: { params: { id: string } }) {
    const { id } = await params;

    const artist = await prisma.user.findUnique({
        where: { id },
        include: {
            artistProfile: true,
            reviewsWritten: true,
        }
    });

    if (!artist || !artist.artistProfile) {
        notFound();
    }

    const profile = artist.artistProfile;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.avatar}>
                    {artist.name ? artist.name[0].toUpperCase() : "A"}
                </div>
                <div className={styles.headerInfo}>
                    <h1 className={styles.name}>{artist.name}</h1>
                    <p className={styles.artForm}>{profile.artForm}</p>
                    <div className={styles.badges}>
                        <span className={styles.badge}>{profile.experience || 0} Years Exp</span>
                        <span className={styles.badge}>₹{profile.pricePerHour || "N/A"}/hr</span>
                        <span className={styles.badge}>{profile.travelRadius || 0} km Travel</span>
                    </div>
                </div>
                <div className={styles.actions}>
                    <Link href={`/book/${artist.id}`} className={styles.bookBtn}>
                        Book Now
                    </Link>
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>About</h2>
                    <p className={styles.bio}>{profile.bio || "No bio available."}</p>
                </div>

                {/* Placeholder for Media/Gallery */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Gallery</h2>
                    <div className={styles.placeholderBox}>
                        Media Gallery Coming Soon
                    </div>
                </div>

                {/* Placeholder for Reviews */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Reviews</h2>
                    <div className={styles.placeholderBox}>
                        No reviews yet.
                    </div>
                </div>
            </div>
        </div>
    );
}
