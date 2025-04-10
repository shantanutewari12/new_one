import { queryKeys } from "@/lib/react-query/query-keys";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetPrescriptionsByPatientId = (patientId?: number | null) => {
    return useQuery({
        queryKey: queryKeys.prescriptions.byPatientId(patientId),
        queryFn: () => api.prescriptions.getPrescriptionsByPatientId(patientId!),
        enabled: !!patientId,
    });
};

export const useGetPrescriptionsByDoctorId = (doctorId?: number | null) => {
    return useQuery({
        queryKey: queryKeys.prescriptions.byDoctorId(doctorId),
        queryFn: () => api.prescriptions.getPrescriptionsByDoctorId(doctorId!),
        enabled: !!doctorId,
    });
};

export const useGetPrescriptionsByConsultationId = (consultationId?: number | null) => {
    return useQuery({
        queryKey: queryKeys.prescriptions.byConsultationId(consultationId),
        queryFn: () => api.prescriptions.getPrescriptionsByConsultationId(consultationId!),
        enabled: !!consultationId,
    });
};
