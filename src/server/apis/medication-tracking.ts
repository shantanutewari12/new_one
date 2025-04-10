"use server";

import { getApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getMedicationTrackingByPatientId = async (patientId: number) => {
    return await getApi<ApiResponse["medicationTracking"]["byPatientId"]>(
        apiEndpoints.medicationTracking.byPatientId(patientId)
    );
};
