"use server";

import { getApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getEventsByPatientId = async (patientId: number) => {
    return await getApi<ApiResponse["events"]["byPatientId"]>(apiEndpoints.events.byPatientId(patientId));
};
