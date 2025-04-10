"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TUpdateConsultationSchema, UpdateConsultationSchema } from "@/lib/schema/consulation";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/ui/date-picker";
import { UserRound } from "lucide-react";
import { useEffect, useMemo } from "react";
import { format, parse } from "date-fns";
import { useGetAllDoctors, useUpdateConsultation } from "@/hooks/api";
import { toast } from "sonner";

const doctorOptions = [
    { label: "Dr. John Doe", value: "1" },
    { label: "Dr. Jane Smith", value: "2" },
    { label: "Dr. Michael Brown", value: "3" },
];

type UpdateConsultationProps = {
    isOpen: boolean;
    onClose(): void;
    consultationId?: number | null;
    dateTime?: string | null;
    doctorId?: number | null;
    patientName?: string | null;
    conditionDescription?: string | null;
};

export default function UpdateConsultation({
    isOpen,
    onClose,
    conditionDescription,
    consultationId,
    dateTime,
    doctorId,
    patientName,
}: UpdateConsultationProps) {
    const { mutate: updateConsultation, isPending } = useUpdateConsultation();

    const { data: doctors, isLoading: isDoctorsLoading } = useGetAllDoctors();
    const doctorOptions = useMemo(
        () =>
            doctors?.map((doctor) => ({
                label: doctor.FullName,
                value: doctor.doctor_id.toString(),
            })) || [],
        [doctors]
    );

    const form = useForm<TUpdateConsultationSchema>({
        resolver: zodResolver(UpdateConsultationSchema),
        defaultValues: {
            doctorId: "",
            date: undefined,
            time: "",
            description: "",
        },
    });

    const handleClose = () => {
        if (isPending) return;

        form.reset();
        onClose();
    };

    useEffect(() => {
        if (!isOpen) return;

        if (dateTime) {
            form.setValue("date", new Date(dateTime));
            form.setValue("time", format(dateTime, "HH:mm"));
        }
        if (conditionDescription) form.setValue("description", conditionDescription);

        if (doctorId) form.setValue("doctorId", doctorId.toString());
    }, [dateTime, isOpen, form, conditionDescription, doctorId]);

    function onSubmit(values: TUpdateConsultationSchema) {
        const doctor = doctors?.find((doctor) => doctor.doctor_id === Number(values.doctorId));

        if (!consultationId) {
            toast.error("Consultation ID is required");
            return;
        }

        updateConsultation(
            {
                date: values.date ? format(values.date, "yyyy-MM-dd") : "",
                time: values.time ? format(parse(values.time, "HH:mm", new Date()), "HH:mm:ss") : "",
                description: values.description,
                doctorName: doctor?.FullName || "",
                fullName: patientName || "",
                doctorId: Number(values.doctorId),
                id: consultationId,
            },
            {
                onSuccess: () => {
                    toast.success("Consultation updated");
                    handleClose();
                },
                onError: () => {
                    toast.error("Failed to update consultation");
                },
            }
        );
    }

    const onOpenChange = (open: boolean) => {
        if (!open) handleClose();
    };

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Update Consultation</SheetTitle>
                    <SheetDescription>Fill in the details below to update the consultation.</SheetDescription>
                </SheetHeader>

                <div className="px-4">
                    <div className="mb-6 px-4 flex items-center bg-secondary rounded-lg p-2">
                        <UserRound className="size-4 text-muted-foreground mr-2" />
                        <span className="mr-4">Patient</span>
                        <span className="text-muted-foreground">{patientName || ""}</span>
                    </div>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
                            <FormField
                                control={form.control}
                                name="doctorId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Doctor <span className="text-red-500">*</span>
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
                                                {doctorOptions.map((option) => (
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
                                name="date"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Date <span className="text-red-500">*</span>
                                        </FormLabel>
                                        <FormControl>
                                            <DatePicker value={field.value} onChange={field.onChange} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="time"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Time <span className="text-red-500">*</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Input type="time" disabled={isPending} {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Condition Description <span className="text-red-500">*</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea disabled={isPending} {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="flex items-center justify-end">
                                <Button disabled={isPending} type="submit">
                                    Update Consultation
                                </Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </SheetContent>
        </Sheet>
    );
}
