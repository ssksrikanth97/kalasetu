import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Discover the Soul of Indian Classical Arts
          </h1>
          <p className={styles.heroSubtitle}>
            Connect with verified artists, book performances, and shop for authentic
            cultural products. The bridge between tradition and the world.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/artists" className={styles.primaryBtn}>
              Find Artists
            </Link>
            <Link href="/register?role=ARTIST" className={styles.secondaryBtn}>
              Join as Artist
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.categories}>
        <h2 className={styles.sectionTitle}>Explore Art Forms</h2>
        <div className={styles.categoryGrid}>
          {["Bharatanatyam", "Carnatic Music", "Kathak", "Hindustani Music", "Odissi", "Kuchipudi"].map((art) => (
            <div key={art} className={styles.categoryCard}>
              <h3>{art}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Why KalaSetu?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>For Seekers</h3>
            <p>Directly book artists for weddings, festivals, and concerts.</p>
          </div>
          <div className={styles.featureCard}>
            <h3>For Artists</h3>
            <p>Showcase your profile, manage bookings, and get paid securely.</p>
          </div>
          <div className={styles.featureCard}>
            <h3>For Institutes</h3>
            <p>Manage students and organize bulk events.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
