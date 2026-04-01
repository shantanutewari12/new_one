"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterMedicineSchema, TRegisterMedicineSchema } from "@/lib/schema/medicine";
import { FormControl, FormField, FormItem, FormLabel, FormMessage, Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useCreateMedicine } from "@/hooks/api/medicines";

const typeOptions = [
    { label: "Tablet", value: "Tablet" },
    { label: "Capsule", value: "Capsule" },
    { label: "Syrup", value: "Syrup" },
    { label: "Injection", value: "Injection" },
    { label: "Drops", value: "Drops" },
];

const unitOptions = [
    { label: "mg", value: "mg" },
    { label: "mcg", value: "mcg" },
    { label: "g", value: "g" },
    { label: "ml", value: "ml" },
    { label: "IU", value: "IU" },
];

const quantityOptions = Array.from({ length: 9 }, (_, i) => (i + 1) * 100);

export default function CreateMedicine() {
    const [isOpen, setIsOpen] = useState(false);
    const imageRef = useRef<HTMLInputElement>(null);
    const { mutateAsync: createMedicine, isPending } = useCreateMedicine();

    const form = useForm<TRegisterMedicineSchema>({
        resolver: zodResolver(RegisterMedicineSchema),
        mode: "onChange",
        defaultValues: {
            name: "",
            type: "",
            unit: "",
            manufacturer: "",
            price: undefined,
            available_quantity: undefined,
        },
    });

    const handleClose = () => {
        if (isPending) return;
        form.reset();
        if (imageRef.current) imageRef.current.value = "";
        setIsOpen(false);
    };

    async function onSubmit(values: TRegisterMedicineSchema) {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("type", values.type);
        formData.append("unit", values.unit);
        if (values.manufacturer) formData.append("manufacturer", values.manufacturer);
        if (values.price !== undefined) formData.append("price", String(values.price));
        if (values.available_quantity !== undefined)
            formData.append("available_quantity", String(values.available_quantity));
        if (values.image && values.image.length > 0) formData.append("image", values.image[0]);

        await createMedicine(formData, {
            onSuccess: () => {
                toast.success("Medicine added successfully");
                handleClose();
            },
            onError: () => {
                toast.error("Failed to add medicine. Please try again.");
            },
        });
    }

    const onOpenChange = (open: boolean) => {
        if (open) setIsOpen(true);
        else handleClose();
    };

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <Button>
                    <Plus />
                    <span>Create Medicine</span>
                </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Add Medicine</SheetTitle>
                    <SheetDescription>Fill in the details below to add a new medicine.</SheetDescription>
                </SheetHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 px-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Medicine Name <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} placeholder="e.g. Paracetamol" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Type <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <Select
                                        disabled={isPending}
                                        onValueChange={field.onChange}
                                        value={field.value} // ✅ fixed
                                    >
                                        <FormControl>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Choose..." />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {typeOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="unit"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Unit <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <Select
                                        disabled={isPending}
                                        onValueChange={field.onChange}
                                        value={field.value} // ✅ fixed
                                    >
                                        <FormControl>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Choose..." />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {unitOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="manufacturer"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Manufacturer</FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} placeholder="e.g. Pharma Inc" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            step="0.01"
                                            disabled={isPending}
                                            placeholder="e.g. 250 ₹"
                                            {...field}
                                            value={field.value ?? ""}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="available_quantity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Available Quantity</FormLabel>
                                    <Select
                                        disabled={isPending}
                                        onValueChange={(val) => field.onChange(Number(val))}
                                        value={field.value !== undefined ? String(field.value) : ""}
                                    >
                                        <FormControl>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Choose..." />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {quantityOptions.map((qty) => (
                                                <SelectItem key={qty} value={String(qty)}>
                                                    {qty}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="image"
                            render={({ field: { onChange } }) => (
                                <FormItem>
                                    <FormLabel>Image</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            disabled={isPending}
                                            ref={imageRef}
                                            onChange={(e) => onChange(e.target.files)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="flex items-center justify-end">
                            <Button disabled={isPending} type="submit">
                                {isPending ? "Adding..." : "Add New Medicine"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    );
}
