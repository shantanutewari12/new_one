import * as auth from "./apis/auth";
import * as patients from "./apis/patients";
import * as consultations from "./apis/consultations";
import * as doctors from "./apis/doctors";
import * as events from "./apis/events";
import * as prescriptions from "./apis/prescription";
import * as medicines from "./apis/medicines";

export const api = {
    auth,
    patients,
    consultations,
    doctors,
    events,
    prescriptions,
    medicines,
};

export * from "./types";
