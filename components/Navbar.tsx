"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";
import { useSession, signOut } from "next-auth/react";

import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const { data: session } = useSession();
    const { totalItems } = useCart();

    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.logo}>
                KalaSetu
            </Link>

            <div className={styles.navLinks}>
                <Link href="/artists" className={styles.navLink}>Artists</Link>
                <Link href="/products" className={styles.navLink}>Marketplace</Link>
                <Link href="/institutes" className={styles.navLink}>Institutes</Link>

                <Link href="/cart" className={styles.navLink}>
                    Cart {totalItems > 0 && <span style={{ background: '#FFD700', color: '#800000', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem', marginLeft: '4px' }}>{totalItems}</span>}
                </Link>

                {session ? (
                    <div className={styles.userMenu}>
                        <Link href="/bookings" className={styles.navLink}>My Bookings</Link>
                        <Link href="/profile" className={styles.navLink}>
                            Hello, {session.user?.name || "User"} ({session.user?.role})
                        </Link>
                        <button onClick={() => signOut()} className={styles.loginBtn}>
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className={styles.authButtons}>
                        <Link href="/login" className={styles.loginBtn}>Login</Link>
                        <Link href="/register" className={styles.signupBtn}>Sign Up</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
