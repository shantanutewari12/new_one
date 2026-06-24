"use server";

import { LoginSchema, TLoginSchema } from "@/lib/schema/auth";
import { signIn, signOut } from "@/lib/next-auth/auth";
import { AuthError } from "next-auth";

import { api } from "@/server";

export const handleLogin = async (values: TLoginSchema) => {
    const validatedFields = LoginSchema.safeParse(values);

    if (!validatedFields.success) {
        throw new Error(validatedFields.error.errors[0]?.message || "Invalid input");
    }

    const { username, password } = validatedFields.data;

    // Fetch user details first to get their role
    const response = await api.auth.loginApi({ username, password }).catch((error) => {
        console.log(error.message || "");
        throw new Error("Invalid credentials");
    });

    if (!response || !response.personDetails) {
        throw new Error("Invalid credentials");
    }

    try {
        await signIn("credentials", {
            username,
            password,
            serializedUser: JSON.stringify(response),
            redirect: false,
        });
    } catch (error) {
        if (error instanceof AuthError && error.type === "CredentialsSignin") {
            throw new Error(error.message);
        }
        throw new Error("Something went wrong");
    }

    return {
        success: true,
        role: response.personDetails.role_name,
    };
};

export const handleLogout = async () => {
    await signOut();
};
