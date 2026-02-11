import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: { id: string } }) {
    const { id } = params;

    try {
        const artist = await prisma.user.findUnique({
            where: { id },
            include: {
                artistProfile: true
            }
        });

        if (!artist || !artist.artistProfile) {
            return NextResponse.json({ error: "Artist not found" }, { status: 404 });
        }

        return NextResponse.json({
            artist: {
                id: artist.id,
                name: artist.name,
                image: artist.image,
                artistProfile: artist.artistProfile
            }
        });
    } catch (error) {
        console.error("Fetch artist error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
