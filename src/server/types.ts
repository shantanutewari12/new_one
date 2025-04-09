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
};
