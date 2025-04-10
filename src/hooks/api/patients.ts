import { queryKeys } from "@/lib/react-query/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetPatients = ({ page = 1, limit = 10 }: { page?: number; limit?: number }) => {
    return useQuery({
        queryKey: queryKeys.patients.paginated({ page, limit }),
        queryFn: () => api.patients.getPatientsPaginated({ page, limit }),
    });
};

export const useCreatePatient = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: api.patients.createPatient,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
        },
    });
};

export const useGetPatientById = (id: number) => {
    return useQuery({
        queryKey: queryKeys.patients.getPatient(id),
        queryFn: () => api.patients.getPatientById(id),
        enabled: !!id,
    });
};
