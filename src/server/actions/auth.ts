"use server";

import { LoginSchema, TLoginSchema } from "@/lib/schema/auth";
import { auth, signIn, signOut } from "@/lib/next-auth/auth";
import { AuthError } from "next-auth";

export const handleLogin = async (values: TLoginSchema) => {
    const validatedFields = LoginSchema.safeParse(values);

    if (!validatedFields.success) {
        throw new Error(validatedFields.error.errors[0]?.message || "Invalid input");
    }

    const { username, password } = validatedFields.data;

    try {
        await signIn("credentials", { username, password, redirect: false });
    } catch (error) {
        if (error instanceof AuthError && error.type === "CredentialsSignin") {
            throw new Error(error.message);
        }
        throw new Error("Something went wrong");
    }
};

export const handleLogout = async () => {
    await signOut();
};

export const getCurrentUser = async () => {
    const sesion = await auth();
    return sesion?.user || null;
};
