import { queryKeys } from "@/lib/react-query/query-keys";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetEventsByPatientId = (patientId?: number) => {
    return useQuery({
        queryKey: queryKeys.events.byPatientId(patientId),
        queryFn: () => api.events.getEventsByPatientId(patientId!),
        enabled: !!patientId,
    });
};
