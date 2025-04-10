export const queryKeys = {
    patients: {
        all: ["patients"] as const,
        paginated: (data?: { page?: number | null; limit?: number | null }) =>
            [...queryKeys.patients.all, "paginated", data] as const,
        getPatient: (id: number) => [...queryKeys.patients.all, "getPatient", id] as const,
    },
    consultations: {
        all: ["consultations"] as const,
        byPatientId: (patientId?: number | null) => [...queryKeys.consultations.all, "byPatientId", patientId] as const,
    },
    doctors: {
        all: ["doctors"] as const,
    },
} as const;
