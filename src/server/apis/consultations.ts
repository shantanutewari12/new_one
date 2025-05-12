"use server";
import { getApi, postApi, putApi } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";
import { parse } from "date-fns";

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
    const dateTime = parse(`${data.date} ${data.time}`, "yyyy-MM-dd HH:mm", new Date()).toISOString();

    const payload = {
        doctor_name: data.doctorName,
        patient_id: data.patientId,
        full_name: data.fullName,
        date_time: dateTime,
        Date: data.date,
        Time: data.time,
        doctor_id: data.doctorId,
        diagnosis: null,
        remarks: null,
        last_seizure: null,
        frequency_during_last_seizure: null,
        condition_description: data.description,
    };
    const result = await postApi<ApiResponse["consultations"]["createConsultation"], typeof payload>(
        apiEndpoints.consultations.createConsultation,
        payload
    );
    return result;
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
    const dateTime = parse(`${data.date} ${data.time}`, "yyyy-MM-dd HH:mm", new Date()).toISOString();

    const payload = {
        doctor_name: data.doctorName,
        full_name: data.fullName,
        date_time: dateTime,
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
