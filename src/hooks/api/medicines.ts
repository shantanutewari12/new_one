import { queryKeys } from "@/lib/react-query/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetAllMedicines = () => {
    return useQuery({
        queryKey: queryKeys.medicines.all,
        queryFn: () => api.medicines.getAllMedicines(),
    });
};

export const useCreateMedicine = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData: FormData) => api.medicines.createMedicine(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.medicines.all });
        },
    });
};
