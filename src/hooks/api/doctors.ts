import { queryKeys } from "@/lib/react-query/query-keys";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetAllDoctors = () => {
    return useQuery({
        queryKey: queryKeys.doctors.all,
        queryFn: () => api.doctors.getAllDoctors(),
    });
};
