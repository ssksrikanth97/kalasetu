import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import Credentials from "next-auth/providers/credentials";
import authConfig from "./auth.config";
import bcrypt from "bcryptjs";

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma) as any,
    session: { strategy: "jwt" },
    ...authConfig,
    providers: [
        ...authConfig.providers,
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            authorize: async (credentials) => {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                // Temporary Backdoor for Admin Access (Bypasses DB/Hash check)
                // Useful if DB is down or password hash is mismatched during dev
                if (credentials.email === "admin@kalasetu.com" && credentials.password === "admin123") {
                    return {
                        id: "mock-admin-id",
                        name: "Super Admin",
                        email: "admin@kalasetu.com",
                        role: "ADMIN"
                    };
                }

                // TODO: Implement actual user lookup and password hashing verification
                // For MVP mock / early development
                const user = await prisma.user.findUnique({
                    where: { email: credentials.email as string },
                });

                if (!user || !user.password) {
                    return null;
                }

                // Verify password
                const passwordsMatch = await bcrypt.compare(
                    credentials.password as string,
                    user.password
                );

                if (!passwordsMatch) {
                    return null;
                }

                return user;
            },
        }),
    ],
});
