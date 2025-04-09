"use client";

import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { handleLogin } from "@/server/actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const AdminLoginSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});

type TAdminLoginSchema = z.infer<typeof AdminLoginSchema>;

export default function AdminLoginForm() {
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl");

    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const form = useForm<TAdminLoginSchema>({
        resolver: zodResolver(AdminLoginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    function onSubmit(values: TAdminLoginSchema) {
        setError("");

        startTransition(() => {
            handleLogin({ role: "admin", ...values }, callbackUrl)
                .then((res) => {
                    if (res?.error) {
                        setError(res.error);
                        return;
                    }
                    form.reset();
                })
                .catch(() => setError("Something went wrong"));
        });
    }

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                    <Input type="text" disabled={isPending} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input type="password" disabled={isPending} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div
                        className={cn(
                            "bg-red-100 text-red-600 h-9 rounded-md flex items-center justify-center text-sm overflow-hidden transition-all duration-200",
                            error ? "h-9" : "h-0"
                        )}
                    >
                        {error}
                    </div>

                    <div className="flex items-center justify-end">
                        <Button disabled={isPending} type="submit">
                            Login
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
