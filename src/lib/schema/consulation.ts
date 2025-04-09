import { z } from "zod";

export const CreateConsultationSchema = z.object({
    doctorId: z.string().min(1, { message: "Doctor is required" }),
    date: z.date({ message: "Date is required" }),
    time: z.string().min(1, { message: "Time is required" }),
    description: z.string().min(1, { message: "Condition Description is required" }),
});

export const UpdateConsultationSchema = CreateConsultationSchema.extend({
    doctorId: z.string().min(1, { message: "Doctor is required" }),
    date: z.date({ message: "Date is required" }),
    time: z.string().min(1, { message: "Time is required" }),
    description: z.string().min(1, { message: "Condition Description is required" }),
});

// types
export type TCreateConsultationSchema = z.infer<typeof CreateConsultationSchema>;
export type TUpdateConsultationSchema = z.infer<typeof UpdateConsultationSchema>;
