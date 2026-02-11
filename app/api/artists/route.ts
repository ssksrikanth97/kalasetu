import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const artForm = searchParams.get("artForm");

    try {
        const whereClause: any = {
            role: "ARTIST",
            artistProfile: {
                isNot: null, // Ensure artist profile exists
                isVerified: true, // Only show verified artists
            }
        };

        if (artForm) {
            whereClause.artistProfile.artForm = {
                contains: artForm,
                mode: "insensitive",
            };
        }

        const artists = await prisma.user.findMany({
            where: whereClause,
            select: {
                id: true,
                name: true,
                image: true,
                artistProfile: {
                    select: {
                        id: true,
                        bio: true,
                        artForm: true,
                        experience: true,
                        pricePerHour: true,
                        travelRadius: true,
                    }
                }
            }
        });

        // Flatten structure for frontend convenience if needed, or keep as is
        const formattedArtists = artists.map((artist: any) => ({
            id: artist.id,
            name: artist.name,
            image: artist.image,
            ...artist.artistProfile
        }));

        return NextResponse.json({ artists: formattedArtists });
    } catch (error) {
        console.error("Fetch artists error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
