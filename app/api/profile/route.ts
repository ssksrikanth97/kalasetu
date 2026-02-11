import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: {
                artistProfile: true,
                instituteProfile: true,
            },
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ user });
    } catch (error) {
        console.error("Profile fetch error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const data = await req.json();
        const { role } = session.user as any; // Role from session

        if (role === "ARTIST") {
            const { bio, artForm, experience, pricePerHour, travelRadius } = data;

            await prisma.artistProfile.upsert({
                where: { userId: session.user.id },
                update: {
                    bio,
                    artForm,
                    experience: Number(experience),
                    pricePerHour: Number(pricePerHour),
                    travelRadius: Number(travelRadius),
                },
                create: {
                    userId: session.user.id,
                    bio,
                    artForm,
                    experience: Number(experience),
                    pricePerHour: Number(pricePerHour),
                    travelRadius: Number(travelRadius),
                }
            });
        } else if (role === "INSTITUTE") {
            const { name, description } = data;
            await prisma.instituteProfile.upsert({
                where: { userId: session.user.id },
                update: { name, description },
                create: { userId: session.user.id, name, description }
            });
        } else {
            // Seeker profile updates (if any specific fields exist)
        }

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error("Profile update error:", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
