import { queryKeys } from "@/lib/react-query/query-keys";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetAllMedicines = () => {
    return useQuery({
        queryKey: queryKeys.medicines.all,
        queryFn: () => api.medicines.getAllMedicines(),
    });
};
