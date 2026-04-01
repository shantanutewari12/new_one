"use server";

import { getApi, postFormDataApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getAllMedicines = async () => {
    return await getApi<ApiResponse["medicines"]["getAll"]>(apiEndpoints.medicines.getAll);
};

export const createMedicine = async (formData: FormData) => {
    return await postFormDataApi<ApiResponse["medicines"]["createMedicine"]>(
        apiEndpoints.medicines.createMedicine,
        formData
    );
};
