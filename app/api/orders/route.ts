import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { items, totalAmount } = await req.json();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
        }

        const order = await prisma.order.create({
            data: {
                userId: session.user.id,
                totalAmount: totalAmount,
                status: "CONFIRMED", // For MVP, assuming successful payment/order
                orderItems: {
                    create: items.map((item: any) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price
                    }))
                }
            }
        });

        return NextResponse.json({ success: true, order });
    } catch (error) {
        console.error("Order creation error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
