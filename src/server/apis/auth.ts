"use server";

import { postApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const loginApi = async (data: { username: string; password: string }) => {
    return await postApi<ApiResponse["auth"]["login"], { username: string; password: string }>(
        apiEndpoints.auth.login,
        data
    );
};

export const adminLoginApi = async (data: { username: string; password: string }) => {
    return await postApi<ApiResponse["auth"]["adminLogin"], { username: string; password: string }>(
        apiEndpoints.auth.adminLogin,
        data
    );
};
