"use server";

import { getApi, postApi, withSearchParams } from "@/lib/api-utils";
import { apiEndpoints } from "../config";
import type { ApiResponse } from "../types";

export const getPatientsPaginated = async (data: { page?: number; limit?: number }) => {
    return await getApi<ApiResponse["patients"]["paginated"]>(
        withSearchParams(apiEndpoints.patients.paginated, {
            page: data.page,
            limit: data.limit,
        })
    );
};

export const createPatient = async (data: {
    FullName: string;
    phoneNumber: string;
    Gender: string;
    age: string;
    AssignedPatientId: string;
}) => {
    const payload = {
        FullName: data.FullName,
        phoneNumber: data.phoneNumber,
        Gender: data.Gender,
        age: data.age,
        AssignedPatientId: data.AssignedPatientId,
        role_id: 1,
        role: "patient",
    };
    return await postApi<ApiResponse["patients"]["createPatient"], typeof payload>(
        apiEndpoints.patients.createPatient,
        payload
    );
};

export const getPatientById = async (id: number) => {
    const response = await getApi<ApiResponse["patients"]["getPatient"]>(apiEndpoints.patients.getPatient(id));
    console.log({ response });

    return response;
};
