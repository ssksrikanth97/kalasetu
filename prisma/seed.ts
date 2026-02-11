import "dotenv/config";
import { PrismaClient, UserRole } from "@prisma/client";
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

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

    // 1. Create Admin
    const admin = await prisma.user.create({
        data: {
            name: "Super Admin",
            email: "admin@kalasetu.com",
            password: "password123", // Plain text as per auth.ts
            role: UserRole.ADMIN,
            emailVerified: new Date(),
        },
    });
    console.log(`Created Admin: ${admin.email}`);

    // 2. Create Artist
    const artistUser = await prisma.user.create({
        data: {
            name: "Ravi Shankar",
            email: "artist@kalasetu.com",
            password: "password123",
            role: UserRole.ARTIST,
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
            password: "password123",
            role: UserRole.INSTITUTE,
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
            password: "password123",
            role: UserRole.SEEKER,
            emailVerified: new Date(),
        },
    });
    console.log(`Created Seeker: ${seekerUser.email}`);

    // 5. Create Products for Artist
    await prisma.product.createMany({
        data: [
            {
                name: "Handmade Sitar Strings",
                description: "High quality strings for professional Sitar players.",
                price: 500,
                category: "Instruments",
                stock: 50,
                artistId: (await prisma.artistProfile.findUnique({ where: { userId: artistUser.id } }))?.id,
                imageUrl: "https://placehold.co/600x400?text=Sitar+Strings",
            },
            {
                name: "Classical Music Theory Book",
                description: "Comprehensive guide to Ragas and Talas.",
                price: 1200,
                category: "Books",
                stock: 20,
                artistId: (await prisma.artistProfile.findUnique({ where: { userId: artistUser.id } }))?.id,
                imageUrl: "https://placehold.co/600x400?text=Theory+Book",
            },
        ],
    });
    console.log("Created sample products");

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
