import { z } from "zod";

export const RegisterPatientSchema = z.object({
    name: z.string().min(1, { message: "Name is required" }),
    patientId: z.string().min(1, { message: "Patient ID is required" }),
    gender: z.string().min(1, { message: "Gender is required" }),
    age: z
        .string()
        .min(1, { message: "Age is required" })
        .regex(/^\d+$/, { message: "Age must be a number" })
        .refine((val) => Number(val) > 0, { message: "Age must be greater than 0" }),
    phone: z
        .string()
        .min(1, { message: "Phone Number is required" })
        .regex(/^\d+$/, { message: "Phone number must contain only digits" })
        .length(10, { message: "Phone number must be exactly 10 digits" }),
});

// types
export type TRegisterPatientSchema = z.infer<typeof RegisterPatientSchema>;
