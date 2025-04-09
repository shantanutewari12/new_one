export const queryKeys = {
    patients: {
        all: ["patients"] as const,
        paginated: (data?: { page?: number | null; limit?: number | null }) =>
            [...queryKeys.patients.all, "paginated", data] as const,
        getPatient: (id: number) => [...queryKeys.patients.all, "getPatient", id] as const,
    },
} as const;
