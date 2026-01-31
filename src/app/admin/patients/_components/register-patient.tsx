"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterPatientSchema, TRegisterPatientSchema } from "@/lib/schema/patient";
import { FormControl, FormField, FormItem, FormLabel, FormMessage, Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useCreatePatient } from "@/hooks/api";
import { toast } from "sonner";

const genderOptions = [
    { label: "Male", value: "M" },
    { label: "Female", value: "F" },
    { label: "Other", value: "O" },
];

export default function RegisterPatient() {
    const [isOpen, setIsOpen] = useState(false);

    const { mutate: createPatient, isPending } = useCreatePatient();

    const form = useForm<TRegisterPatientSchema>({
        resolver: zodResolver(RegisterPatientSchema),
        defaultValues: {
            name: "",
            patientId: "",
            gender: "",
            age: "",
            phone: "",
        },
    });

    const handleClose = () => {
        if (isPending) return;

        form.reset();
        setIsOpen(false);
    };

    function onSubmit(values: TRegisterPatientSchema) {
        createPatient(
            {
                FullName: values.name,
                phoneNumber: values.phone,
                Gender: values.gender,
                age: values.age,
                AssignedPatientId: values.patientId,
            },
            {
                onSuccess: () => {
                    toast.success("Patient registered successfully");
                    handleClose();
                },
                onError: () => {
                    toast.error("Failed to register patient");
                },
            }
        );
    }

    const onOpenChange = (open: boolean) => {
        if (open) setIsOpen(true);
        else handleClose();
    };

    const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, "");
        return value.slice(0, 10);
    };

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <Button>
                    <Plus />
                    <span>Register Patient</span>
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Register Patient</SheetTitle>
                    <SheetDescription>Fill in the details below to register a new patient.</SheetDescription>
                </SheetHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 px-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Full Name <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="patientId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Patient Id <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="age"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Age <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="gender"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Gender <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <Select
                                        disabled={isPending}
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Choose..." />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {genderOptions.map((option) => (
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
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Phone Number <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isPending}
                                            {...field}
                                            type="tel"
                                            inputMode="numeric"
                                            maxLength={10}
                                            onChange={(e) => {
                                                const sanitizedValue = handlePhoneInput(e);
                                                field.onChange(sanitizedValue);
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex items-center justify-end">
                            <Button disabled={isPending} type="submit">
                                Register Patient
                            </Button>
                        </div>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    );
}
