import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { MOCK_PRODUCTS } from "@/lib/mockData";

export async function GET(req: Request) {
    const session = await auth();

    if (!session || !session.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const products = await prisma.product.findMany({
            include: {
                artist: {
                    include: { user: { select: { name: true } } }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        if (products.length === 0) {
            // Map mock data structure to expected format if needed,
            // but MOCK_PRODUCTS already includes necessary fields
            const mockInventory = MOCK_PRODUCTS.map(p => ({
                id: p.id,
                name: p.name,
                category: p.category,
                price: p.price,
                stock: p.stock,
                artistName: p.artist.user.name
            }));
            return NextResponse.json({ products: mockInventory });
        }

        const formattedProducts = products.map(p => ({
            id: p.id,
            name: p.name,
            category: p.category,
            price: p.price.toString(),
            stock: p.stock,
            artistName: p.artist?.user?.name || "Unknown"
        }));

        return NextResponse.json({ products: formattedProducts });
    } catch (error) {
        console.error("Fetch inventory error:", error);
        const mockInventory = MOCK_PRODUCTS.map(p => ({
            id: p.id,
            name: p.name,
            category: p.category,
            price: p.price,
            stock: p.stock,
            artistName: p.artist.user.name
        }));
        return NextResponse.json({ products: mockInventory });
    }
}
