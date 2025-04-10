"use server";

import { getApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getAllDoctors = async () => {
    return await getApi<ApiResponse["doctors"]["getDoctors"]>(apiEndpoints.doctors.getDoctors);
};
