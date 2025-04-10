import { queryKeys } from "@/lib/react-query/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetConsultationsByPatientId = (patientId?: number) => {
    return useQuery({
        queryKey: queryKeys.consultations.byPatientId(patientId),
        queryFn: () => api.consultations.getConsultationsByPatientId(patientId!),
        enabled: !!patientId,
    });
};

export const useCreateConsultation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: api.consultations.createConsultation,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.consultations.all });
        },
    });
};

export const useGetAllConsultations = () => {
    return useQuery({
        queryKey: queryKeys.consultations.all,
        queryFn: api.consultations.getAllConsultations,
    });
};

export const useUpdateConsultation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: api.consultations.updateConsultation,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.consultations.all });
        },
    });
};

export const useGetConsultationsByDoctorId = (doctorId: number) => {
    return useQuery({
        queryKey: queryKeys.consultations.byDoctorId(doctorId),
        queryFn: () => api.consultations.getConsultationsByDoctorId(doctorId),
        enabled: !!doctorId,
    });
};

export const useGetConsultationById = (consultationId: number) => {
    return useQuery({
        queryKey: queryKeys.consultations.byId(consultationId),
        queryFn: () => api.consultations.getConsultationById(consultationId),
        enabled: !!consultationId,
    });
};
