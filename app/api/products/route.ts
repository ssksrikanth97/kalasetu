import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

import { MOCK_PRODUCTS } from "@/lib/mockData";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    try {
        let whereClause: any = {};
        if (category) {
            whereClause.category = category;
        }

        const products = await prisma.product.findMany({
            where: whereClause,
            include: {
                artist: {
                    include: { user: { select: { name: true } } }
                }
            }
        });

        if (products.length === 0) {
            return NextResponse.json({ products: MOCK_PRODUCTS });
        }

        return NextResponse.json({ products });
    } catch (error) {
        console.error("Fetch products error:", error);
        // Fallback to mock data on error (e.g. DB down)
        return NextResponse.json({ products: MOCK_PRODUCTS });
    }
}
