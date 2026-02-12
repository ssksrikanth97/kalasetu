"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/marketplace/ProductCard";
import styles from "./page.module.css";

const CATEGORIES = ["All", "Dance Costumes", "Temple Jewelry", "Instruments", "Pooja Items", "Books"];

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            let url = "/api/products";
            if (selectedCategory !== "All") {
                url += `?category=${encodeURIComponent(selectedCategory)}`;
            }
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                setProducts(data.products || []);
            } else {
                console.error("Failed to fetch products:", res.status);
            }
        } catch (error) {
            console.error("Fetch products error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>KalaSetu Store</h1>
                <p className={styles.subtitle}>Authentic products directly from artisans</p>

                <div className={styles.categories}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            className={`${styles.categoryBtn} ${selectedCategory === cat ? styles.activeCategory : ""}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            {loading ? (
                <div className={styles.loading}>Loading products...</div>
            ) : (
                <div className={styles.grid}>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={{
                                    ...product,
                                    artistName: product.artist?.user?.name
                                }}
                            />
                        ))
                    ) : (
                        <div className={styles.noResults}>No products found in this category.</div>
                    )}
                </div>
            )}
        </div>
    );
}
