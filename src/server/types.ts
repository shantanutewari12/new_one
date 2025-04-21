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
    diagnosis: string | null;
    remarks: string | null;
    last_seizure: string | null;
    frequency_during_last_seizure: number | string | null;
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

type MedicineDetails = {
    medicine_id: number;
    name: string;
    type: string;
    manufacturer: string;
    description: string;
    price: string;
    available_quantity: number;
    created_at: string;
    updated_at: string;
};

type CreatePrescriptionResponse = {
    message: string;
    prescriptions: {
        prescription_id: number;
    }[];
};

type MedicationTrackingDetails = {
    message: string;
    tracking: {
        tracking_id: number;
        patient_id: number;
        prescription_id: number;
        medication_date: string;
        meal_type: string;
        meal_timing: string;
        quantity_taken: number;
        status: string;
        remarks: string;
        medicine_id: number;
        medicine_name: string;
        dosage: string;
    }[];
};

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
        getById: {
            id: number;
            patient_id: number;
            full_name: string;
            age: number | null;
            address: string | null;
            phoneNumber: string;
            date_time: string;
            doctor_id: number;
            doctor_name: string;
            condition_description: string;
            diagnosis: string | null;
            remarks: string | null;
            last_seizure: string | null;
            frequency_during_last_seizure: number | string | null;
            Date: string;
            Time: string;
            status: string | null;
        };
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
        createPrescription: CreatePrescriptionResponse;
    };
    medicines: {
        getAll: MedicineDetails[];
    };
    medicationTracking: {
        byPatientId: MedicationTrackingDetails;
    };
};
