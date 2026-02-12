import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(req: Request) {
    try {
        const session = await auth();

        // Ensure user is authenticated
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const data = await req.json();
        const userId = session.user.id;

        // Extract onboarding fields
        const {
            artistName,
            dob,
            gender,
            danceForms, // Expecting array
            bio,
            experienceYears,
            guruName,
            experienceLevel,
            performanceCount,
            performerType,
            signatureItem,
            videoLinks, // CSV string or array
            awards,
            mediaCoverage,
            feeRange,
            pricingType,
            travelStayRequired,
            advancePercentage,
            gstApplicable,
            providesCostume,
            // Consent fields handled on client/frontend mainly, backend just trusts submission
        } = data;

        // Process data formats
        const dobDate = dob ? new Date(dob) : null;
        const experienceYearsInt = experienceYears ? parseInt(experienceYears.toString()) : null;
        const performanceCountInt = performanceCount ? parseInt(performanceCount.toString()) : null;
        const advancePercentageInt = advancePercentage ? parseInt(advancePercentage.toString()) : null;

        // Handle videoLinks: form might send CSV string or array
        let videoLinksArray: string[] = [];
        if (Array.isArray(videoLinks)) {
            videoLinksArray = videoLinks;
        } else if (typeof videoLinks === 'string') {
            videoLinksArray = videoLinks.split(',').map((s: string) => s.trim()).filter(Boolean);
        }

        // Upsert ArtistProfile
        // Ideally user should only be able to create one profile
        const profile = await prisma.artistProfile.upsert({
            where: { userId: userId },
            update: {
                stageName: artistName,
                dob: dobDate,
                gender,
                danceForms: Array.isArray(danceForms) ? danceForms : [],
                bio,
                experienceYears: experienceYearsInt,
                guruName,
                experienceLevel,
                performanceCount: performanceCountInt,
                performerType,
                signatureItem,
                videoLinks: videoLinksArray,
                awards,
                mediaCoverage,
                feeRange,
                pricingType,
                travelStayRequired,
                advancePercentage: advancePercentageInt,
                gstApplicable,
                providesCostume,
                artForm: Array.isArray(danceForms) && danceForms.length > 0 ? danceForms[0] : "Various", // Fallback for required field
                isVerified: false, // Default to false until admin approves
            },
            create: {
                userId: userId,
                stageName: artistName,
                dob: dobDate,
                gender,
                danceForms: Array.isArray(danceForms) ? danceForms : [],
                bio,
                experienceYears: experienceYearsInt,
                guruName,
                experienceLevel,
                performanceCount: performanceCountInt,
                performerType,
                signatureItem,
                videoLinks: videoLinksArray,
                awards,
                mediaCoverage,
                feeRange,
                pricingType,
                travelStayRequired,
                advancePercentage: advancePercentageInt,
                gstApplicable,
                providesCostume,
                artForm: Array.isArray(danceForms) && danceForms.length > 0 ? danceForms[0] : "Various",
                isVerified: false,
            },
        });

        // Update user role to ARTIST to ensure they appear in Admin Dashboard
        await prisma.user.update({
            where: { id: userId },
            data: { role: "ARTIST" }
        });

        // Update user role to ARTIST if needed (though they might already have chosen it on registration)
        // Optionally notify admin (create Notification record if model exists, else just log)
        console.log(`New Artist Onboarded: ${artistName} (${userId})`);

        return NextResponse.json({ success: true, profile });

    } catch (error) {
        console.error("Onboarding error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
