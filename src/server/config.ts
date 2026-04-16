import { env } from "@/data/env/server";

const endpoint = env.API_ENDPOINT;

export const apiEndpoints = {
    auth: {
        login: `${endpoint}/login`,
    },
    patients: {
        paginated: `${endpoint}/getPatients`,
        createPatient: `${endpoint}/register`,
        getPatient: (id: number) => `${endpoint}/getPatients/${id}`,
    },
    consultations: {
        byPatientId: (id: number) => `${endpoint}/consultationPatient/${id}`,
        createConsultation: `${endpoint}/createConsultation`,
        getAll: `${endpoint}/getAllConsultation`,
        updateConsultation: (id: number) => `${endpoint}/consultation/${id}`,
        getByDoctorId: (id: number) => `${endpoint}/getConsultationBydrId/${id}`,
        getById: (id: number) => `${endpoint}/consultation/${id}`,
    },
    doctors: {
        getDoctors: `${endpoint}/getAllDoctor`,
    },
    events: {
        byPatientId: (id: number) => `${endpoint}/event/patient/${id}`,
    },
    prescriptions: {
        byPatientId: (id: number) => `${endpoint}/getPrescriptionPatientId/${id}`,
        byDoctorId: (id: number) => `${endpoint}/getPrescriptionsByDoctor/${id}`,
        byConsultationId: (id: number) => `${endpoint}/getConsultPrescription/${id}`,
        createPrescription: `${endpoint}/prescription`,
        updatePrescription: (id: number) => `${endpoint}/prescription/${id}`,
    },
    medicines: {
        getAll: `${endpoint}/getAllMedicines`,
        createMedicine: `${endpoint}/createMedicine`,
    },
    medicationTracking: {
        byPatientId: (id: number) => `${endpoint}/getmedicationTrackingByPatient/${id}`,
    },
} as const;
