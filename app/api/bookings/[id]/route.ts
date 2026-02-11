import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    const session = await auth();
    const { id } = params;

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { status } = await req.json(); // "ACCEPTED" or "REJECTED"

        if (!["ACCEPTED", "REJECTED"].includes(status)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        const booking = await prisma.booking.findUnique({
            where: { id },
            include: { artist: true }
        });

        if (!booking) {
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        }

        // Verify the user is the artist for this booking
        // Booking.artistId is the ArtistProfile ID.
        // We need to check if session.user.id owns this ArtistProfile.
        if (booking.artist.userId !== session.user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const updatedBooking = await prisma.booking.update({
            where: { id },
            data: { status }
        });

        return NextResponse.json({ success: true, booking: updatedBooking });
    } catch (error) {
        console.error("Booking update error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
