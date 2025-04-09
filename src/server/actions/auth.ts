"use server";

import { LoginSchema, TLoginSchema } from "@/lib/schema/auth";
import { auth, signIn, signOut } from "@/lib/next-auth/auth";
import { AuthError } from "next-auth";

export const handleLogin = async (values: TLoginSchema, callbackUrl?: string | null) => {
    const validatedFields = LoginSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: validatedFields.error.errors[0]?.message || "Invalid input" };
    }

    const { username, password, role } = validatedFields.data;

    try {
        await signIn("credentials", { username, password, role, redirectTo: callbackUrl || undefined });
    } catch (error) {
        if (error instanceof AuthError && error.type === "CredentialsSignin") {
            return { error: "Invalid Credentials!" };
        }

        throw error;
    }
};

export const handleLogout = async () => {
    await signOut();
};

export const getCurrentUser = async () => {
    const sesion = await auth();
    return sesion?.user || null;
};
