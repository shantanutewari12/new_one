import { LoginSchema } from "@/lib/schema/auth";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import authConfig from "./auth.config";
import { env } from "@/data/env/server";
import { api } from "@/server";

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                const validatedFields = LoginSchema.safeParse(credentials);

                if (!validatedFields.success) throw new CredentialsSignin("Invalid credentials");

                const { username, password, role } = validatedFields.data;

                if (role !== "admin" && role !== "doctor") throw new CredentialsSignin("Invalid credentials");

                if (role === "admin") {
                    const response = await api.auth.adminLoginApi({ username, password }).catch((error) => {
                        console.log(error.message || "");
                        throw new Error("Unknown db error occurred");
                    });

                    if (!response || !response.personDetails) throw new CredentialsSignin("Invalid credentials");

                    return {
                        id: response.personDetails.PersonID.toString(),
                        email: response.personDetails.Email,
                        name: response.personDetails.FullName,
                        details: response.personDetails,
                    };
                }

                // role is doctor

                const response = await api.auth.loginApi({ username, password }).catch((error) => {
                    console.log(error.message || "");
                    throw new Error("Unknown db error occurred");
                });

                if (!response || !response.personDetails || !response.ID)
                    throw new CredentialsSignin("Invalid credentials");

                return {
                    id: response.personDetails.PersonID.toString(),
                    email: response.personDetails.Email,
                    name: response.personDetails.FullName,
                    details: response.personDetails,
                    doctorId: response.ID.doctor_id,
                };
            },
        }),
    ],
    session: {
        strategy: "jwt",
    },
    secret: env.AUTH_SECRET,
});
