"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AdminSidebar.module.css";
import { signOut } from "next-auth/react";

export default function AdminSidebar() {
    const pathname = usePathname();

    const links = [
        { name: "Dashboard", href: "/admin" },
        { name: "Inventory", href: "/admin/inventory" },
        { name: "Bookings", href: "/admin/bookings" },
        { name: "Users", href: "/admin/users" },
    ];

    return (
        <aside className={styles.sidebar}>
            <Link href="/" className={styles.title}>
                KalaSetu Admin
            </Link>

            <nav className={styles.nav}>
                {links.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`${styles.link} ${isActive ? styles.active : ""}`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            <button onClick={() => signOut({ callbackUrl: "/" })} className={styles.logout}>
                Sign Out
            </button>
        </aside>
    );
}
