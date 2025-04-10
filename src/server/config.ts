import { env } from "@/data/env/server";

const endpoint = env.API_ENDPOINT;

export const apiEndpoints = {
    auth: {
        login: `${endpoint}/testing/login`,
        adminLogin: `${endpoint}/testing/login/admin`,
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
    },
    doctors: {
        getDoctors: `${endpoint}/testing/getAllDoctor`,
    },
} as const;
