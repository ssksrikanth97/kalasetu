import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@prisma/client";

export async function POST(req: Request) {
    try {
        const { name, email, password, role } = await req.json();

        if (!email || !password || !name) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Check if user exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            );
        }

        // Create user
        // TODO: Hash password before saving (e.g., using bcrypt)
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password, // RAW PASSWORD FOR MVP - HASH IN PRODUCTION
                role: role as UserRole || "SEEKER",
            },
        });

        // Create empty profile based on role
        if (role === "ARTIST") {
            await prisma.artistProfile.create({
                data: {
                    userId: user.id,
                    artForm: "Not specified", // Placeholder
                }
            });
        } else if (role === "INSTITUTE") {
            await prisma.instituteProfile.create({
                data: {
                    userId: user.id,
                    name: name, // Default to user name
                }
            });
        }

        return NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
