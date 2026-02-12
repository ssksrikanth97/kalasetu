"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import Link from "next/link";

interface Product {
    id: string;
    name: string;
    category: string;
    price: string;
    stock: number;
    artistName: string;
}

export default function AdminInventory() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const res = await fetch("/api/admin/inventory");
                if (res.ok) {
                    const data = await res.json();
                    setProducts(data.products);
                }
            } catch (error) {
                console.error("Failed to fetch inventory", error);
            } finally {
                setLoading(false);
            }
        };

        fetchInventory();
    }, []);

    if (loading) return <div className={styles.loading}>Loading inventory...</div>;

    return (
        <div className={styles.container}>
            <header className={styles.header} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                    <h1 className={styles.title}>Inventory</h1>
                    <p className={styles.subtitle} style={{ fontSize: "1rem", color: "#64748b", marginBottom: 0 }}>
                        Manage products and stock levels.
                    </p>
                </div>
                <Link
                    href="/admin/inventory/new"
                    className={`${styles.button} ${styles.approveBtn}`}
                    style={{ textDecoration: "none" }}
                >
                    + Add Product
                </Link>
            </header>

            <section className={styles.section}>
                <div className={styles.card} style={{ padding: 0, overflow: "hidden" }}>
                    {products.length === 0 ? (
                        <div style={{ padding: "3rem", textAlign: "center", color: "#64748b" }}>
                            <p>No products found.</p>
                        </div>
                    ) : (
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                            <thead style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                                <tr>
                                    <th style={{ padding: "1rem", textAlign: "left", fontWeight: "500", color: "#64748b" }}>Product Name</th>
                                    <th style={{ padding: "1rem", textAlign: "left", fontWeight: "500", color: "#64748b" }}>Category</th>
                                    <th style={{ padding: "1rem", textAlign: "left", fontWeight: "500", color: "#64748b" }}>Artist</th>
                                    <th style={{ padding: "1rem", textAlign: "left", fontWeight: "500", color: "#64748b" }}>Price</th>
                                    <th style={{ padding: "1rem", textAlign: "left", fontWeight: "500", color: "#64748b" }}>Stock</th>
                                    <th style={{ padding: "1rem", textAlign: "left", fontWeight: "500", color: "#64748b" }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                                        <td style={{ padding: "1rem", color: "#0f172a", fontWeight: "500" }}>{product.name}</td>
                                        <td style={{ padding: "1rem", color: "#64748b" }}>{product.category}</td>
                                        <td style={{ padding: "1rem", color: "#64748b" }}>{product.artistName}</td>
                                        <td style={{ padding: "1rem", color: "#0f172a" }}>₹{product.price}</td>
                                        <td style={{ padding: "1rem", color: "#64748b" }}>{product.stock}</td>
                                        <td style={{ padding: "1rem" }}>
                                            <span style={{
                                                padding: "2px 8px",
                                                borderRadius: "9999px",
                                                background: product.stock > 10 ? "#dcfce7" : "#fee2e2",
                                                color: product.stock > 10 ? "#166534" : "#991b1b",
                                                fontSize: "0.75rem",
                                                fontWeight: "500",
                                                display: "inline-flex",
                                                alignItems: "center"
                                            }}>
                                                {product.stock > 0 ? "In Stock" : "Out of Stock"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </section>
        </div>
    );
}
