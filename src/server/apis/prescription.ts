"use server";

import { getApi, postApi, putApi } from "@/lib/api-utils";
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

export const createPrescription = async (data: {
    consultationId: number;
    prescriptionDetails: {
        medicineId: number;
        dosage: string;
        timeToTake: string;
        quantity: number;
        unit: string;
        mealType: string;
    }[];
}) => {
    const payload = data.prescriptionDetails.map((detail) => ({
        consultation_id: data.consultationId,
        medicine_id: detail.medicineId,
        dosage: detail.dosage,
        time_to_take: detail.timeToTake,
        quantity: detail.quantity,
        unit: detail.unit,
        meal_type: detail.mealType,
    }));

    return await postApi<ApiResponse["prescriptions"]["createPrescription"], typeof payload>(
        apiEndpoints.prescriptions.createPrescription,
        payload
    );
};

export const updatePrescription = async (data: {
    prescriptionId: number;
    dosage: string;
    timeToTake: string;
    quantity: number;
    unit: string;
    mealType: string;
    medicineId: number;
}) => {
    const payload = {
        dosage: data.dosage,
        time_to_take: data.timeToTake,
        quantity: data.quantity,
        unit: data.unit,
        meal_type: data.mealType,
        medicine_id: data.medicineId,
    };

    return await putApi(apiEndpoints.prescriptions.updatePrescription(data.prescriptionId), payload);
};
