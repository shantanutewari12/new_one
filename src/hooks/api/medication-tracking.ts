import { queryKeys } from "@/lib/react-query/query-keys";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/server";

export const useGetMedicationTrackingByPatientId = (patientId?: number | null) => {
    return useQuery({
        queryKey: queryKeys.medicationTracking.byPatientId(patientId),
        queryFn: () => api.medicationTracking.getMedicationTrackingByPatientId(patientId!),
        enabled: !!patientId,
    });
};
