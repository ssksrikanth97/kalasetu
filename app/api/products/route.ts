import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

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

        return NextResponse.json({ products });
    } catch (error) {
        console.error("Fetch products error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
