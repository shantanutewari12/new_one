// import { z } from "zod";

// export const RegisterMedicineSchema = z.object({
//     name: z.string().min(1, { message: "Medicine name is required" }),
//     type: z.string().min(1, { message: "Medicine type is required" }),
//     unit: z.string().min(1, { message: "Medicine unit is required" }),
// });

// export type TRegisterMedicineSchema = z.infer<typeof RegisterMedicineSchema>;

import { z } from "zod";

export const RegisterMedicineSchema = z.object({
    name: z.string().min(1, "Medicine name is required"),
    type: z.string().min(1, "Type is required"),
    unit: z.string().min(1, "Unit is required"),
    manufacturer: z.string().optional(),
    price: z.coerce
        .number({ invalid_type_error: "Price must be a number" })
        .positive("Price must be positive")
        .optional(),
    available_quantity: z.coerce
        .number({ invalid_type_error: "Quantity must be a number" })
        .int()
        .nonnegative("Quantity cannot be negative")
        .optional(),
    image: z
        .custom<FileList>()
        .optional()
        .refine(
            (files) => !files || files.length === 0 || files[0].size <= 5 * 1024 * 1024,
            "Image must be less than 5MB"
        )
        .refine(
            (files) =>
                !files || files.length === 0 || ["image/jpeg", "image/png", "image/webp"].includes(files[0].type),
            "Only JPG, PNG, or WEBP allowed"
        ),
});

export type TRegisterMedicineSchema = z.infer<typeof RegisterMedicineSchema>;
