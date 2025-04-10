export enum UserRole {
    ADMIN = "Admin",
    DOCTOR = "Doctor",
}

export type PersonDetails = {
    PersonID: number;
    LastName?: string | null;
    FirstName?: string | null;
    Age: number;
    Email?: string | null;
    PhoneNumber: string;
    Gender: string;
    BloodGroup?: string | null;
    Address?: string | null;
    role_id: number;
    FullName: string;
    role: string;
    role_name: UserRole;
};

type AdminLoginResponse = {
    message: string;
    personDetails: PersonDetails;
};

type LoginResponse = {
    message: string;
    ID: {
        doctor_id: number;
    };
    personDetails: PersonDetails;
};

type PatientDetails = {
    PersonID: number;
    FullName: string;
    Age: number;
    PhoneNumber: string;
    Gender: string;
    BloodGroup: string | null;
    medical_history: string | null;
    insurance_details: string | null;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    username: string;
    password: string;
};

type PaginatedPatientsResponse = {
    pagination: {
        page: number;
        limit: number;
    };
    Patients: (PatientDetails & {
        patient_id: number;
    })[];
};

type CreatePatientResponse = {
    message: string;
    user_id: number;
    roleUserId: number;
    Username: string;
    Password: string;
};

type ConsultationDetails = {
    id: number;
    patient_id: number;
    full_name: string;
    age: number | null;
    address: string | null;
    phone_number: string;
    date_time: string;
    doctor_id: number;
    doctor_name: string;
    condition_description: string;
    Date: string;
    Time: string;
    status: string | null;
};

type DoctorDetails = {
    doctor_id: number;
    PersonID: number;
    FullName: string;
    Age: number;
    PhoneNumber: string;
    Gender: string;
    specialty: string | null;
    license_number: string | null;
    years_of_experience: string | null;
};

type CreateConsultationResponse = {
    message: string;
    consultation_id: number;
};

type AllConsultationsResponse = (ConsultationDetails & {
    row_num: number;
})[];

type ConsultationByDoctorIdResponse = (ConsultationDetails & {
    row_num: number;
})[];

type EventDetails = {
    event_id: number;
    patient_id: number;
    event_date: string;
    event_time: string;
    duration_minutes: number;
    measures_taken: string;
    created_at: string;
    updated_at: string;
    event_type_id: number;
    event_name: string;
};

type PrescriptionDetails = {
    prescription_id: number;
    consultation_id: number;
    prescribed_date: string;
    dosage: string;
    time_to_take: string;
    created_at: string;
    updated_at: string;
    quantity: number;
    number_of_days: number;
    status: string;
    unit: string;
    meal_type: string;
    conditions: string | null;
};

// {
//     "consultation": {
//         "id": 118,
//         "patient_id": 47,
//         "full_name": "Sophia",
//         "age": null,
//         "address": null,
//         "phone_number": "",
//         "date_time": "2025-04-25T16:23:00.000Z",
//         "doctor_id": 14,
//         "doctor_name": "Dr. John",
//         "condition_description": "Bipolar Disorder 123",
//         "Date": "2025-04-23T00:00:00.000Z",
//         "Time": "16:20:00",
//         "status": null
//     },
//     "prescriptions": [
//         {
//             "prescription_id": 346,
//             "dosage": "100",
//             "time_to_take": "Before Meal",
//             "quantity": 1,
//             "number_of_days": 0,
//             "unit": "mg",
//             "meal_type": "Breakfast",
//             "medicine_id": 14,
//             "medicine_name": "Epidiolex"
//         },

//     ]
// }

export type ApiResponse = {
    auth: {
        login: LoginResponse;
        adminLogin: AdminLoginResponse;
    };
    patients: {
        paginated: PaginatedPatientsResponse;
        createPatient: CreatePatientResponse;
        getPatient: PatientDetails;
    };
    consultations: {
        byPatientId: ConsultationDetails[];
        createConsultation: CreateConsultationResponse;
        getAll: AllConsultationsResponse;
        updateConsultation: { message: string };
        getByDoctorId: ConsultationByDoctorIdResponse;
        getById: ConsultationDetails;
    };
    doctors: {
        getDoctors: DoctorDetails[];
    };
    events: {
        byPatientId: EventDetails[];
    };
    prescriptions: {
        byPatientId: {
            medicine_id: number;
            medicine_name: string;
            prescriptions: PrescriptionDetails[];
        }[];
        byDoctorId: {
            consultation: {
                consultation_id: number;
                patient_id: number;
                full_name: string;
                date_time: string;
                condition_description: string;
            };
            prescriptions: {
                prescription_id: number;
                dosage: string;
                time_to_take: string;
                quantity: number;
                unit: string;
                meal_type: string;
                medicine_id: number;
                medicine_name: string;
            }[];
        }[];
        byConsultationId: {
            consultation: ConsultationDetails;
            prescriptions: {
                prescription_id: number;
                dosage: string;
                time_to_take: string;
                quantity: number;
                unit: string;
                meal_type: string;
                medicine_id: number;
                medicine_name: string;
            }[];
        };
    };
};
