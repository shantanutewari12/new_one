import { queryKeys } from "@/lib/react-query/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

export const useCreatePrescription = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: api.prescriptions.createPrescription,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.prescriptions.all });
        },
    });
};

export const useUpdatePrescription = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: api.prescriptions.updatePrescription,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.prescriptions.all });
        },
    });
};
