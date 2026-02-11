"use client";

import { useCart } from "@/context/CartContext";
import styles from "./cart.module.css";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function CartPage() {
    const { items, removeItem, clearCart, totalPrice } = useCart();
    const { data: session } = useSession();
    const router = useRouter();

    const handleCheckout = async () => {
        if (!session) {
            router.push("/login?callbackUrl=/cart");
            return;
        }

        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: items.map(item => ({
                        productId: item.id,
                        quantity: item.quantity,
                        price: item.price
                    })),
                    totalAmount: totalPrice
                }),
            });

            if (res.ok) {
                clearCart();
                alert("Order placed successfully!");
                router.push("/bookings?type=orders"); // Or a dedicated orders page
            } else {
                alert("Failed to place order");
            }
        } catch (error) {
            console.error("Checkout error", error);
            alert("An error occurred");
        }
    };

    if (items.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.emptyCart}>
                    <h2>Your cart is empty</h2>
                    <Link href="/products" className={styles.continueBtn}>
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Shopping Cart</h1>

            <div className={styles.cartList}>
                {items.map((item) => (
                    <div key={item.id} className={styles.cartItem}>
                        <div className={styles.itemInfo}>
                            <div className={styles.itemImage}>
                                {item.name[0]}
                            </div>
                            <div className={styles.itemDetails}>
                                <h3>{item.name}</h3>
                                <span className={styles.itemPrice}>₹{item.price.toFixed(2)} x {item.quantity}</span>
                            </div>
                        </div>

                        <div className={styles.itemActions}>
                            <span className={styles.totalPrice}>₹{(item.price * item.quantity).toFixed(2)}</span>
                            <button onClick={() => removeItem(item.id)} className={styles.removeBtn}>
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.summary}>
                <div className={styles.grandTotal}>
                    Total: ₹{totalPrice.toFixed(2)}
                </div>
                <button onClick={handleCheckout} className={styles.checkoutBtn}>
                    Checkout
                </button>
            </div>
        </div>
    );
}
