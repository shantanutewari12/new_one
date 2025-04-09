import { UserRoles } from "@/drizzle/constants";
import { type PersonDetails } from "@/server";
import type { DefaultSession } from "next-auth";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
    interface User {
        id?: string;
        name?: string | null;
        email?: string | null;
        details?: PersonDetails;
        doctorId?: number;
    }
    interface Session {
        user: {
            id: string;
            name?: string | null;
            email?: string | null;
            details?: PersonDetails;
            doctorId?: number;
        } & DefaultSession["user"];
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        name?: string | null;
        email?: string | null;
        details?: PersonDetails;
        doctorId?: number;
    }
}
