import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import { MOCK_BOOKINGS } from "@/lib/mockData";

export async function GET(req: Request) {
    const session = await auth();

    if (!session || !session.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Helper to format mock data
    const formatMockBookings = (bookings: any[]) => {
        return bookings.map(b => ({
            id: b.id,
            seekerName: b.seeker.name,
            artistName: b.artist.user.name,
            startDate: b.startDate,
            endDate: b.endDate,
            status: b.status,
            totalPrice: b.totalPrice,
            createdAt: new Date().toISOString()
        }));
    };

    try {
        const bookings = await prisma.booking.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                seeker: {
                    select: { name: true, email: true }
                },
                artist: {
                    include: {
                        user: {
                            select: { name: true, email: true }
                        }
                    }
                }
            }
        });

        if (bookings.length === 0) {
            return NextResponse.json({ bookings: formatMockBookings(MOCK_BOOKINGS) });
        }

        // Transform data for easier frontend consumption
        const formattedBookings = bookings.map(booking => ({
            id: booking.id,
            seekerName: booking.seeker?.name || "Unknown",
            artistName: booking.artist?.user?.name || "Unknown",
            startDate: booking.startDate,
            endDate: booking.endDate,
            status: booking.status,
            totalPrice: booking.totalPrice,
            createdAt: booking.createdAt
        }));

        return NextResponse.json({ bookings: formattedBookings });
    } catch (error) {
        console.error("Fetch bookings error:", error);
        return NextResponse.json({ bookings: formatMockBookings(MOCK_BOOKINGS) });
    }
}
