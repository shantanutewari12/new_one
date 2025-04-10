"use server";

import { getApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getAllMedicines = async () => {
    return await getApi<ApiResponse["medicines"]["getAll"]>(apiEndpoints.medicines.getAll);
};
