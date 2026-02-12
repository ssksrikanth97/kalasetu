import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { MOCK_ARTISTS } from "@/lib/mockData";

export default async function Home() {
  const traditions = [
    { name: "Dance Forms", image: "/dance.png" },
    { name: "Vocal Music", image: "/hero-bg.png" },
    { name: "Festivals", image: "/hero-bg.png" },
  ];

  // Fetch Featured Artists (from DB or Mock)
  let featuredArtists = [];
  try {
    // Ensure prisma is initialized
    if (!prisma || !prisma.user) {
      throw new Error("Prisma client not initialized");
    }
    const dbArtists = await prisma.user.findMany({
      where: { role: "ARTIST" },
      take: 3,
      include: { artistProfile: true }
    });

    if (dbArtists.length > 0) {
      featuredArtists = dbArtists.map(artist => ({
        name: artist.name || "Unknown Artist",
        specialty: artist.artistProfile?.artForm || "Classical Art",
        image: artist.image || "/dance.png", // Fallback image
        rating: (Math.random() * (5.0 - 4.5) + 4.5).toFixed(1), // Mock rating for demo
        id: artist.id
      }));
    } else {
      // Fallback to Mock if DB empty
      throw new Error("No artists in DB");
    }
  } catch (error) {
    console.error("Failed to fetch featured artists:", error);
    // Fallback to Mock Data
    featuredArtists = MOCK_ARTISTS.slice(0, 3).map(artist => ({
      name: artist.name,
      specialty: artist.artistProfile?.artForm,
      image: (artist as any).image || "/dance.png",
      rating: (artist as any).rating || 4.8,
      id: artist.id
    }));
  }

  const performances = [
    {
      title: "Bharatanatyam Recital",
      artist: "Sridevi Nair",
      date: "March 15, 2026",
      venue: "Kalakshetra, Chennai",
      price: "₹500",
    },
    {
      title: "Tabla Solo Performance",
      artist: "Vikram Gupta",
      date: "March 20, 2026",
      venue: "India Habitat Centre, Delhi",
      price: "₹750",
    },
  ];

  const products = [
    { name: "Brass Kalash Set", price: "₹2,499", image: "/hero-bg.png" },
    { name: "Kathak Ghungroo", price: "₹1,299", image: "/dance.png" },
    { name: "Tanpura", price: "₹15,999", image: "/hero-bg.png" },
  ];

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <p className={styles.heroLabel}>WELCOME TO KALASETU</p>
          <h1 className={styles.heroTitle}>
            Discover the Soul of<br />
            <span className={styles.heroTitleAccent}>Indian Classical Arts</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Connect with master artists, book authentic performances, and explore the rich heritage of Indian classical traditions
          </p>
          <div className={styles.heroButtons}>
            <Link href="/artists" className={styles.primaryBtn}>
              Explore Now
            </Link>
            <Link href="/onboarding/artist" className={styles.secondaryBtn}>
              Join as Artist
            </Link>
          </div>
        </div>
        <div className={styles.scrollIndicator}>↓</div>
      </section>

      {/* Discover the Traditions */}
      <section className={styles.traditions}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>OUR HERITAGE</p>
          <h2 className={styles.sectionTitle}>Discover the Traditions</h2>
        </div>
        <div className={styles.traditionsGrid}>
          {traditions.map((tradition, idx) => (
            <div key={idx} className={styles.traditionCard}>
              <div className={styles.traditionImage}>
                <Image src={tradition.image} alt={tradition.name} fill style={{ objectFit: 'cover' }} />
                <div className={styles.traditionOverlay}></div>
              </div>
              <h3 className={styles.traditionName}>{tradition.name}</h3>
              <Link href="/artists" className={styles.traditionLink}>Explore →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Artists */}
      <section className={styles.featuredArtists}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>MAESTROS</p>
          <h2 className={styles.sectionTitle}>Featured Artists</h2>
          <p className={styles.sectionSubtitle}>
            Connect with India's finest classical artists, each a master in their tradition
          </p>
        </div>
        <div className={styles.artistsGrid}>
          {featuredArtists.map((artist, idx) => (
            <div key={idx} className={styles.artistCard}>
              <div className={styles.artistImage}>
                <Image src={artist.image} alt={artist.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.artistInfo}>
                <h3 className={styles.artistName}>{artist.name}</h3>
                <p className={styles.artistSpecialty}>{artist.specialty}</p>
                <div className={styles.artistRating}>
                  <span>⭐ {artist.rating}</span>
                </div>
                <Link href={`/artists/${artist.id}`} className={styles.artistViewBtn}>View Profile</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Performances */}
      <section className={styles.performances}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>LIVE EVENTS</p>
          <h2 className={styles.sectionTitle}>Upcoming Performances</h2>
        </div>
        <div className={styles.performancesGrid}>
          {performances.map((perf, idx) => (
            <div key={idx} className={styles.performanceCard}>
              <div className={styles.performanceHeader}>
                <div className={styles.performanceBadge}>LIVE</div>
                <h3 className={styles.performanceTitle}>{perf.title}</h3>
              </div>
              <div className={styles.performanceDetails}>
                <p className={styles.performanceArtist}>👤 {perf.artist}</p>
                <p className={styles.performanceDate}>📅 {perf.date}</p>
                <p className={styles.performanceVenue}>📍 {perf.venue}</p>
              </div>
              <div className={styles.performanceFooter}>
                <span className={styles.performancePrice}>{perf.price}</span>
                <Link href="/book" className={styles.performanceBookBtn}>Book Tickets</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Authentic Products */}
      <section className={styles.products}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>SHOP</p>
          <h2 className={styles.sectionTitle}>Authentic Products</h2>
        </div>
        <div className={styles.productsGrid}>
          {products.map((product, idx) => (
            <div key={idx} className={styles.productCard}>
              <div className={styles.productImage}>
                <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.productInfo}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productPrice}>{product.price}</p>
                <Link href="/products" className={styles.productBtn}>View Details</Link>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.viewAllContainer}>
          <Link href="/products" className={styles.viewAllBtn}>View All Products →</Link>
        </div>
      </section>
    </div>
  );
}
