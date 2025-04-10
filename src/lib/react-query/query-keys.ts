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
        byDoctorId: (doctorId?: number | null) => [...queryKeys.consultations.all, "byDoctorId", doctorId] as const,
        byId: (id: number) => [...queryKeys.consultations.all, "byId", id] as const,
    },
    doctors: {
        all: ["doctors"] as const,
    },
    events: {
        all: ["events"] as const,
        byPatientId: (patientId?: number | null) => [...queryKeys.events.all, "byPatientId", patientId] as const,
    },
    prescriptions: {
        all: ["prescriptions"] as const,
        byPatientId: (patientId?: number | null) => [...queryKeys.prescriptions.all, "byPatientId", patientId] as const,
        byDoctorId: (doctorId?: number | null) => [...queryKeys.prescriptions.all, "byDoctorId", doctorId] as const,
        byConsultationId: (consultationId?: number | null) =>
            [...queryKeys.prescriptions.all, "byConsultationId", consultationId] as const,
    },
    medicines: {
        all: ["medicines"] as const,
    },
    medicationTracking: {
        all: ["medicationTracking"] as const,
        byPatientId: (patientId?: number | null) =>
            [...queryKeys.medicationTracking.all, "byPatientId", patientId] as const,
    },
} as const;
