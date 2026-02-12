import "dotenv/config";
import { PrismaClient, UserRole } from "@prisma/client";
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from "bcryptjs";

console.log("DATABASE_URL:", process.env.DATABASE_URL);

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log("Start seeding...");

    // Cleanup existing data
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.review.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.product.deleteMany();
    await prisma.artistProfile.deleteMany();
    await prisma.instituteProfile.deleteMany();
    await prisma.user.deleteMany();

    const adminPassword = await bcrypt.hash("admin123", 10);
    const userPassword = await bcrypt.hash("password123", 10);

    // 1. Create Admin
    const admin = await prisma.user.create({
        data: {
            name: "Super Admin",
            email: "admin@kalasetu.com",
            password: adminPassword,
            role: "ADMIN",
            emailVerified: new Date(),
        },
    });
    console.log(`Created Admin: ${admin.email}`);

    // 2. Create Artist
    const artistUser = await prisma.user.create({
        data: {
            name: "Ravi Shankar",
            email: "artist@kalasetu.com",
            password: userPassword,
            role: "ARTIST",
            emailVerified: new Date(),
            artistProfile: {
                create: {
                    artForm: "Sitar",
                    bio: "Classical Sitar player with 15 years of experience.",
                    experience: 15,
                    pricePerHour: 2000,
                    travelRadius: 50,
                    isVerified: true,
                },
            },
        },
    });
    console.log(`Created Artist: ${artistUser.email}`);

    // 3. Create Institute
    const instituteUser = await prisma.user.create({
        data: {
            name: "Gandharva Mahavidyalaya",
            email: "institute@kalasetu.com",
            password: userPassword,
            role: "INSTITUTE",
            emailVerified: new Date(),
            instituteProfile: {
                create: {
                    name: "Gandharva Mahavidyalaya",
                    description: "Premier institute for Indian Classical Music and Dance.",
                    isVerified: true,
                },
            },
        },
    });
    console.log(`Created Institute: ${instituteUser.email}`);

    // 4. Create Seeker
    const seekerUser = await prisma.user.create({
        data: {
            name: "Rahul Verma",
            email: "seeker@kalasetu.com",
            password: userPassword,
            role: "SEEKER",
            emailVerified: new Date(),
        },
    });
    console.log(`Created Seeker: ${seekerUser.email}`);

    // 5. Create Products for Artist
    const artistProfile = await prisma.artistProfile.findUnique({ where: { userId: artistUser.id } });
    if (!artistProfile) throw new Error("Artist profile not found");

    await prisma.product.createMany({
        data: [
            {
                name: "Handmade Sitar Strings",
                description: "High quality strings for professional Sitar players.",
                price: 500,
                category: "Instruments",
                stock: 50,
                artistId: artistProfile.id,
                imageUrl: "https://placehold.co/600x400?text=Sitar+Strings",
            },
            {
                name: "Classical Music Theory Book",
                description: "Comprehensive guide to Ragas and Talas.",
                price: 1200,
                category: "Books",
                stock: 20,
                artistId: artistProfile.id,
                imageUrl: "https://placehold.co/600x400?text=Theory+Book",
            },
            {
                name: "Tabla Set (Professional)",
                description: "High-quality Dayan and Bayan with heavy copper.",
                price: 15000,
                category: "Instruments",
                stock: 5,
                artistId: artistProfile.id,
                imageUrl: "https://placehold.co/600x400?text=Tabla+Set",
            }
        ],
    });
    console.log("Created sample products");

    // 6. Create Bookings
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    await prisma.booking.createMany({
        data: [
            {
                seekerId: seekerUser.id,
                artistId: artistProfile.id,
                startDate: tomorrow,
                endDate: new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000), // 2 hours
                status: "PENDING",
                totalPrice: 4000,
            },
            {
                seekerId: seekerUser.id,
                artistId: artistProfile.id,
                startDate: nextWeek,
                endDate: new Date(nextWeek.getTime() + 3 * 60 * 60 * 1000), // 3 hours
                status: "ACCEPTED",
                totalPrice: 6000,
            },
            {
                seekerId: seekerUser.id,
                artistId: artistProfile.id,
                startDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                endDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000),
                status: "COMPLETED",
                totalPrice: 2000,
            },
            {
                seekerId: seekerUser.id,
                artistId: artistProfile.id,
                startDate: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000), // 2 weeks later
                endDate: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
                status: "CANCELLED",
                totalPrice: 8000,
            }
        ]
    });
    console.log("Created sample bookings");

    console.log("Seeding finished.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
