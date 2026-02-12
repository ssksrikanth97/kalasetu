"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const { data: session } = useSession();
    const { totalItems } = useCart();
    const pathname = usePathname();

    if (pathname?.startsWith("/admin")) return null;

    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.logo}>
                KALASETU
            </Link>

            <div className={styles.navLinks}>
                <Link href="/" className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`}>HOME</Link>
                <Link href="/about" className={`${styles.navLink} ${pathname === "/about" ? styles.active : ""}`}>ABOUT US</Link>
                <Link href="/events" className={`${styles.navLink} ${pathname === "/events" ? styles.active : ""}`}>EVENTS</Link>
                <Link href="/products" className={`${styles.navLink} ${pathname === "/products" ? styles.active : ""}`}>STORE</Link>
            </div>

            <div className={styles.navIcons}>
                <Link href="/cart" className={styles.iconBtn} aria-label="Cart">
                    <span className={styles.icon}>🛒</span>
                    {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
                </Link>

                {session ? (
                    <div className={styles.userMenu}>
                        <Link href="/profile" className={styles.iconBtn} aria-label="Profile">
                            <span className={styles.icon}>👤</span>
                        </Link>
                        {session.user?.role === "ADMIN" && (
                            <Link href="/admin" className={styles.adminBadge}>Admin</Link>
                        )}
                        <button onClick={() => signOut()} className={styles.logoutBtn}>⏻</button>
                    </div>
                ) : (
                    <Link href="/login" className={styles.iconBtn} aria-label="Login">
                        <span className={styles.icon}>👤</span>
                    </Link>
                )}
            </div>
        </nav>
    );
}
