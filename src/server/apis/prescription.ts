"use server";

import { getApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getPrescriptionsByPatientId = async (patientId: number) => {
    return await getApi<ApiResponse["prescriptions"]["byPatientId"]>(apiEndpoints.prescriptions.byPatientId(patientId));
};

export const getPrescriptionsByDoctorId = async (doctorId: number) => {
    return await getApi<ApiResponse["prescriptions"]["byDoctorId"]>(apiEndpoints.prescriptions.byDoctorId(doctorId));
};

export const getPrescriptionsByConsultationId = async (consultationId: number) => {
    return await getApi<ApiResponse["prescriptions"]["byConsultationId"]>(
        apiEndpoints.prescriptions.byConsultationId(consultationId)
    );
};
