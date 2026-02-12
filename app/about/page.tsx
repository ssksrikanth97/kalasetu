
import styles from "./about.module.css";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>About KalaSetu</h1>
                    <p className={styles.subtitle}>Bridging Traditions, Connecting Cultures</p>
                </div>
            </section>

            {/* Mission Section */}
            <section className={styles.section}>
                <div className={styles.grid}>
                    <div className={styles.imageWrapper}>
                        <div className={styles.placeholderImage}>🎭</div>
                    </div>
                    <div className={styles.textWrapper}>
                        <h2 className={styles.sectionTitle}>Our Mission</h2>
                        <p className={styles.text}>
                            KalaSetu is dedicated to preserving and promoting the rich tapestry of Indian classical arts.
                            We believe that art is the soul of a culture, and our mission is to create a digital bridge ("Setu")
                            that connects master artisans and performers with a global audience who cherishes these ancient traditions.
                        </p>
                        <p className={styles.text}>
                            Whether it is the intricate movements of Bharatanatyam, the soulful ragas of Hindustani music,
                            or the exquisite craftsmanship of traditional instruments, KalaSetu brings them all to your fingertips.
                        </p>
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className={`${styles.section} ${styles.bgAlt}`}>
                <div className={`${styles.grid} ${styles.reverse}`}>
                    <div className={styles.imageWrapper}>
                        <div className={styles.placeholderImage}>🌏</div>
                    </div>
                    <div className={styles.textWrapper}>
                        <h2 className={styles.sectionTitle}>Our Vision</h2>
                        <p className={styles.text}>
                            We envision a world where Indian classical arts are not just preserved in museums but are living,
                            breathing traditions that thrive in the modern era. By empowering artists with a platform to showcase
                            their talent and sell their crafts directly, we aim to sustain the livelihoods of thousands of cultural custodians.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={styles.section}>
                <h2 className={styles.centerTitle}>Core Values</h2>
                <div className={styles.valuesGrid}>
                    <div className={styles.valueCard}>
                        <div className={styles.icon}>🤝</div>
                        <h3>Authenticity</h3>
                        <p>We ensure every artist and product on our platform represents genuine tradition.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <div className={styles.icon}>🌟</div>
                        <h3>Empowerment</h3>
                        <p>Directly supporting artists by eliminating middlemen and ensuring fair compensation.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <div className={styles.icon}>🕊️</div>
                        <h3>Connection</h3>
                        <p>Fostering a deep connection between the artist and the appreciator.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
