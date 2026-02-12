"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    emailVerified: string | null;
    createdAt: string;
    artistProfile?: {
        isVerified: boolean;
    };
}

export default function AdminUsers() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("/api/admin/users");
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data.users);
                }
            } catch (error) {
                console.error("Failed to fetch users", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <div className={styles.loading}>Loading users...</div>;

    const getStatusStyle = (user: User) => {
        if (user.role === "ARTIST") {
            const isVerified = user.artistProfile?.isVerified;
            return {
                padding: "4px 8px",
                borderRadius: "4px",
                background: isVerified ? "#dcfce7" : "#ffedd5",
                color: isVerified ? "#166534" : "#9a3412",
                fontSize: "0.85rem",
                fontWeight: "bold"
            };
        }
        return {
            padding: "4px 8px",
            borderRadius: "4px",
            background: user.role === "ADMIN" ? "#fee2e2" : "#e0f2fe",
            color: user.role === "ADMIN" ? "#991b1b" : "#075985",
            fontSize: "0.85rem"
        };
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>User Management</h1>
            <div className={styles.section}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
                            <th style={{ padding: "12px" }}>Name</th>
                            <th style={{ padding: "12px" }}>Email</th>
                            <th style={{ padding: "12px" }}>Role</th>
                            <th style={{ padding: "12px" }}>Status</th>
                            <th style={{ padding: "12px" }}>Joined</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                                <td style={{ padding: "12px" }}>{user.name}</td>
                                <td style={{ padding: "12px" }}>{user.email}</td>
                                <td style={{ padding: "12px" }}>{user.role}</td>
                                <td style={{ padding: "12px" }}>
                                    <span style={getStatusStyle(user)}>
                                        {user.role === "ARTIST"
                                            ? (user.artistProfile?.isVerified ? "Verified Artist" : "Pending Approval")
                                            : (user.role === "ADMIN" ? "Administrator" : "Active Seeker")}
                                    </span>
                                </td>
                                <td style={{ padding: "12px" }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
