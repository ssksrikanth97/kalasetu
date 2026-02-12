"use client";

import styles from "./ProductCard.module.css";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Toast from "@/components/ui/Toast";

interface ProductProps {
    id: string;
    name: string;
    price: number; // Decimal in DB, number here
    imageUrl: string | null;
    category: string;
    artistName?: string;
}

export default function ProductCard({ product }: { product: ProductProps }) {
    const { addItem } = useCart();
    const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" } | null>(null);

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1,
            imageUrl: product.imageUrl || undefined,
        });
        setToast({ show: true, message: "Added to cart successfully!", type: "success" });
    };

    return (
        <>
            <div className={styles.card}>
                <div className={styles.imageContainer}>
                    {/* Placeholder for product image */}
                    <div className={styles.placeholderImage}>
                        {product.name[0]}
                    </div>
                </div>
                <div className={styles.content}>
                    <div className={styles.category}>{product.category}</div>
                    <h3 className={styles.name}>{product.name}</h3>
                    {product.artistName && <div className={styles.artist}>by {product.artistName}</div>}

                    <div className={styles.footer}>
                        <span className={styles.price}>₹{Number(product.price).toFixed(2)}</span>
                        <button onClick={handleAddToCart} className={styles.addBtn}>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
            {toast && toast.show && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </>
    );
}
