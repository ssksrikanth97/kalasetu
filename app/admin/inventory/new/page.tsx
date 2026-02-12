"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "../../admin.module.css"; // Reuse admin styles

export default function AddProductPage() {
    const router = useRouter();
    const [artists, setArtists] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    // Form state
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("Instruments");
    const [stock, setStock] = useState("1");
    const [artistId, setArtistId] = useState("");

    useEffect(() => {
        // Fetch artists for dropdown
        const fetchArtists = async () => {
            const res = await fetch("/api/admin/artists");
            // Note: Reuse existing /api/admin/artists?verified=true if needed, 
            // or we might need to update that API to return ALL artists for selection.
            // For now, let's assume it returns a list we can use. 
            // The current /api/admin/artists returns pending artists only. 
            // We should create a new route or query param, but for MVP speed, 
            // let's fetch ALL users who are artists.
        };
        // Actually, let's just make a quick helper to get all artists.
        // Or update the existing one.
        // Let's create a specific fetch here or assume the API exists.
        // For simplicity, I'll update the artists API in the next step to support 'all' query.
    }, []);

    // Better approach: fetch from a new endpoint /api/admin/artists/all or similar.
    // I'll implement the fetch inside useEffect once I verify the endpoint.

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/admin/inventory", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    description,
                    price,
                    category,
                    stock,
                    artistId
                })
            });

            if (res.ok) {
                alert("Product created successfully!");
                router.push("/admin/inventory");
                router.refresh();
            } else {
                alert("Failed to create product");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Add New Product</h1>
            <div className={styles.section}>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "600px" }}>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Product Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={e => setName(e.target.value)}
                            style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Description</label>
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc", minHeight: "100px" }}
                        />
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Price (₹)</label>
                            <input
                                type="number"
                                required
                                min="0"
                                value={price}
                                onChange={e => setPrice(e.target.value)}
                                style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
                            />
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Stock</label>
                            <input
                                type="number"
                                required
                                min="0"
                                value={stock}
                                onChange={e => setStock(e.target.value)}
                                style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Category</label>
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
                        >
                            <option value="Instruments">Instruments</option>
                            <option value="Books">Books</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Artist (Seller)</label>
                        {/* Temporary Input until Dropdown is ready */}
                        <input
                            type="text"
                            placeholder="Enter Artist Profile ID (UUID)"
                            required
                            value={artistId}
                            onChange={e => setArtistId(e.target.value)}
                            style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
                        />
                        <small style={{ color: "#666" }}>* For now, please enter the Artist Profile UUID directly from the database or console logic.</small>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "0.75rem",
                            background: "#800000",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            fontWeight: "bold",
                            cursor: loading ? "not-allowed" : "pointer",
                            marginTop: "1rem"
                        }}
                    >
                        {loading ? "Creating..." : "Create Product"}
                    </button>
                </form>
            </div>
        </div>
    );
}
