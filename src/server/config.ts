import { env } from "@/data/env/server";

const endpoint = env.API_ENDPOINT;

export const apiEndpoints = {
    auth: {
        login: `${endpoint}/testing/login`,
    },
    patients: {
        paginated: `${endpoint}/testing/getPatients`,
        createPatient: `${endpoint}/testing/register`,
        getPatient: (id: number) => `${endpoint}/testing/getPatients/${id}`,
    },
    consultations: {
        byPatientId: (id: number) => `${endpoint}/testing/consultationPatient/${id}`,
        createConsultation: `${endpoint}/testing/createConsultation`,
        getAll: `${endpoint}/testing/getAllConsultation`,
        updateConsultation: (id: number) => `${endpoint}/testing/consultation/${id}`,
        getByDoctorId: (id: number) => `${endpoint}/testing/getConsultationBydrId/${id}`,
        getById: (id: number) => `${endpoint}/testing/consultation/${id}`,
    },
    doctors: {
        getDoctors: `${endpoint}/testing/getAllDoctor`,
    },
    events: {
        byPatientId: (id: number) => `${endpoint}/testing/event/patient/${id}`,
    },
    prescriptions: {
        byPatientId: (id: number) => `${endpoint}/testing/getPrescriptionPatientId/${id}`,
        byDoctorId: (id: number) => `${endpoint}/testing/getPrescriptionsByDoctor/${id}`,
        byConsultationId: (id: number) => `${endpoint}/testing/getConsultPrescription/${id}`,
        createPrescription: `${endpoint}/testing/prescription`,
        updatePrescription: (id: number) => `${endpoint}/testing/prescription/${id}`,
    },
    medicines: {
        getAll: `${endpoint}/testing/getAllMedicines`,
        createMedicine: `${endpoint}/testing/createMedicine`,
    },
    medicationTracking: {
        byPatientId: (id: number) => `${endpoint}/testing/getmedicationTrackingByPatient/${id}`,
    },
} as const;
