"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { CreateConsultationSchema, TCreateConsultationSchema } from "@/lib/schema/consulation";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/ui/date-picker";

const doctorOptions = [
    { label: "Dr. John Doe", value: "1" },
    { label: "Dr. Jane Smith", value: "2" },
    { label: "Dr. Michael Brown", value: "3" },
];

export default function CreateConsulation() {
    const [isOpen, setIsOpen] = useState(false);

    const form = useForm<TCreateConsultationSchema>({
        resolver: zodResolver(CreateConsultationSchema),
        defaultValues: {
            doctorId: "",
            date: undefined,
            time: "",
            description: "",
        },
    });

    const isPending = false;

    const handleClose = () => {
        if (isPending) return;

        form.reset();
        setIsOpen(false);
    };

    function onSubmit(values: TCreateConsultationSchema) {
        console.log(values);
    }

    const onOpenChange = (open: boolean) => {
        if (open) setIsOpen(true);
        else handleClose();
    };

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <Button variant="default">
                    <Plus />
                    Create Consultation
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Create Consultation</SheetTitle>
                    <SheetDescription>Fill in the details below to create a new consultation.</SheetDescription>
                </SheetHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 px-4">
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
                                Create Consultation
                            </Button>
                        </div>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    );
}
