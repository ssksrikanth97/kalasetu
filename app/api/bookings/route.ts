import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { artistId, startDate, endDate, totalPrice } = await req.json();

        if (!artistId || !startDate || !endDate) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        // Find the ArtistProfile ID for the given User ID (artistId passed from frontend is User ID)
        const artistProfile = await prisma.artistProfile.findUnique({
            where: { userId: artistId }
        });

        if (!artistProfile) {
            return NextResponse.json({ error: "Artist profile not found" }, { status: 404 });
        }

        const booking = await prisma.booking.create({
            data: {
                seekerId: session.user.id,
                artistId: artistProfile.id,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                totalPrice: totalPrice,
                status: "PENDING"
            }
        });

        return NextResponse.json({ success: true, booking });

    } catch (error) {
        console.error("Booking creation error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    const session = await auth();
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type"); // "sent" or "received"

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        let whereClause: any = {};

        if (type === "sent") {
            // Bookings made by the user (Seeker)
            whereClause = { seekerId: session.user.id };
        } else if (type === "received") {
            // Bookings received by the user (Artist)
            // First find artist profile
            const artistProfile = await prisma.artistProfile.findUnique({
                where: { userId: session.user.id }
            });

            if (!artistProfile) {
                return NextResponse.json({ bookings: [] });
            }

            whereClause = { artistId: artistProfile.id };
        } else {
            // Default to sent? Or simple both? Let's default to sent
            whereClause = { seekerId: session.user.id };
        }

        const bookings = await prisma.booking.findMany({
            where: whereClause,
            include: {
                seeker: {
                    select: { name: true, image: true }
                },
                artist: {
                    include: {
                        user: {
                            select: { name: true, image: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json({ bookings });
    } catch (error) {
        console.error("Fetch bookings error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
