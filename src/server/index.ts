import * as auth from "./apis/auth";
import * as patients from "./apis/patients";
import * as consultations from "./apis/consultations";
import * as doctors from "./apis/doctors";

export const api = {
    auth,
    patients,
    consultations,
    doctors,
};

export * from "./types";
