import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
    const session = await auth();

    if (!session || !session.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const artists = await prisma.user.findMany({
            where: {
                role: "ARTIST",
                artistProfile: {
                    isVerified: false
                }
            },
            select: {
                id: true,
                name: true,
                email: true,
                artistProfile: true
            }
        });

        return NextResponse.json({ artists });
    } catch (error) {
        console.error("Fetch pending artists error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    const session = await auth();

    if (!session || !session.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { artistId, action } = await req.json();

        if (action === "approve") {
            // Find profile first
            // Assuming artistId is User ID, need to update ArtistProfile linked to it.
            await prisma.artistProfile.update({
                where: { userId: artistId },
                data: { isVerified: true }
            });

            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ error: "Invalid action" }, { status: 400 });

    } catch (error) {
        console.error("Admin action error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
