"use server";

import { getApi, postApi, putApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getConsultationsByPatientId = async (patientId: number) => {
    return await getApi<ApiResponse["consultations"]["byPatientId"]>(apiEndpoints.consultations.byPatientId(patientId));
};

export const createConsultation = async (data: {
    patientId: number;
    doctorId: number;
    date: string;
    time: string;
    description: string;
    doctorName: string;
    fullName: string;
}) => {
    const payload = {
        doctor_name: data.doctorName,
        patient_id: data.patientId,
        full_name: data.fullName,
        date_time: data.date && data.time ? `${data.date} ${data.time}` : "",
        Date: data.date,
        Time: data.time,
        doctor_id: data.doctorId,
        condition_description: data.description,
    };
    return await postApi<ApiResponse["consultations"]["createConsultation"], typeof payload>(
        apiEndpoints.consultations.createConsultation,
        payload
    );
};

export const getAllConsultations = async () => {
    return await getApi<ApiResponse["consultations"]["getAll"]>(apiEndpoints.consultations.getAll);
};

export const updateConsultation = async (data: {
    id: number;
    doctorName: string;
    doctorId: number;
    date: string;
    time: string;
    description: string;
    fullName: string;
}) => {
    const payload = {
        doctor_name: data.doctorName,
        full_name: data.fullName,
        date_time: data.date && data.time ? `${data.date} ${data.time}` : "",
        doctor_id: data.doctorId,
        condition_description: data.description,
    };
    return await putApi<ApiResponse["consultations"]["updateConsultation"], typeof payload>(
        apiEndpoints.consultations.updateConsultation(data.id),
        payload
    );
};

export const getConsultationsByDoctorId = async (doctorId: number) => {
    return await getApi<ApiResponse["consultations"]["getByDoctorId"]>(
        apiEndpoints.consultations.getByDoctorId(doctorId)
    );
};

export const getConsultationById = async (consultationId: number) => {
    return await getApi<ApiResponse["consultations"]["getById"]>(apiEndpoints.consultations.getById(consultationId));
};
