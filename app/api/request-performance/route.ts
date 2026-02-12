import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(req: Request) {
    try {
        const session = await auth();
        const data = await req.json();

        const {
            eventName,
            eventDate,
            venueLocation,
            danceForm,
            numberOfArtists,
            specialRequests
        } = data;

        // Basic validation
        if (!eventName || !eventDate || !venueLocation || !numberOfArtists) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const performanceRequest = await prisma.performanceRequest.create({
            data: {
                eventName,
                eventDate: new Date(eventDate),
                venueLocation,
                danceForm,
                numberOfArtists: parseInt(numberOfArtists.toString()),
                specialRequests,
                seekerId: session?.user?.id || null, // Create even if not logged in (guest request)
            },
        });

        return NextResponse.json({ success: true, request: performanceRequest });

    } catch (error) {
        console.error("Performance request error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
