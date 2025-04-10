import * as auth from "./apis/auth";
import * as patients from "./apis/patients";
import * as consultations from "./apis/consultations";
import * as doctors from "./apis/doctors";
import * as events from "./apis/events";
import * as prescriptions from "./apis/prescription";
import * as medicines from "./apis/medicines";
import * as medicationTracking from "./apis/medication-tracking";

export const api = {
    auth,
    patients,
    consultations,
    doctors,
    events,
    prescriptions,
    medicines,
    medicationTracking,
};

export * from "./types";
