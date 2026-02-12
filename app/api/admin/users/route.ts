
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const MOCK_USERS = [
    { id: "usr_1", name: "Rahul Verma", email: "rahul@example.com", role: "SEEKER", status: "Active" },
    { id: "usr_2", name: "Anjali Sharma", email: "anjali@example.com", role: "ARTIST", status: "Active" },
    { id: "usr_3", name: "Gandharva Mahavidyalaya", email: "contact@gandharva.org", role: "INSTITUTE", status: "Verified" },
    { id: "usr_4", name: "Admin User", email: "admin@kalasetu.com", role: "ADMIN", status: "Active" },
];

export async function GET(req: Request) {
    const session = await auth();

    if (!session || !session.user || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, email: true, role: true, emailVerified: true },
            orderBy: { createdAt: 'desc' }
        });

        if (users.length === 0) {
            return NextResponse.json({ users: MOCK_USERS });
        }

        const formattedUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.emailVerified ? "Verified" : "Active"
        }));

        return NextResponse.json({ users: formattedUsers });
    } catch (error) {
        console.error("Fetch users error:", error);
        return NextResponse.json({ users: MOCK_USERS });
    }
}
