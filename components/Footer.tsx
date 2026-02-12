"use client";

import Link from "next/link";
import styles from "./Footer.module.css";
import { usePathname } from "next/navigation";

export default function Footer() {
    const pathname = usePathname();

    // Hide footer on admin routes, including login
    if (pathname?.startsWith("/admin")) return null;

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerBrand}>
                    <Link href="/" className={styles.logo}>KALASETU</Link>
                    <p className={styles.description}>
                        Preserving and promoting the rich heritage of Indian Classical Arts.
                        Connecting master artists with art lovers worldwide.
                    </p>
                    <div className={styles.socialIcons}>
                        <Link href="#"><span className={styles.icon}>𝕏</span></Link>
                        <Link href="#"><span className={styles.icon}>f</span></Link>
                        <Link href="#"><span className={styles.icon}>📸</span></Link>
                        <Link href="#"><span className={styles.icon}>in</span></Link>
                    </div>
                </div>

                <div className={styles.footerLinks}>
                    <div className={styles.linkColumn}>
                        <h3>QUICK LINKS</h3>
                        <Link href="/artists">Find Artists</Link>
                        <Link href="/products">Marketplace</Link>
                        <Link href="/institutes">Institutes</Link>
                        <Link href="/register?role=ARTIST">Join as Artist</Link>
                    </div>

                    <div className={styles.linkColumn}>
                        <h3>SUPPORT</h3>
                        <Link href="/faq">FAQs</Link>
                        <Link href="/terms">Terms of Service</Link>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/contact">Contact Us</Link>
                    </div>

                    <div className={styles.linkColumn}>
                        <h3>NEWSLETTER</h3>
                        <p className={styles.newsletterText}>Get update on latest performances and products.</p>
                        <form className={styles.newsletterForm}>
                            <input type="email" placeholder="Your email address" />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>
            </div>
            <div className={styles.footerBottom}>
                <p>&copy; 2026 KalaSetu. All rights reserved.</p>
            </div>
        </footer>
    );
}
