"use client";

import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { handleLogin } from "@/server/actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const LoginSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});

type TLoginSchema = z.infer<typeof LoginSchema>;

export default function LoginForm({ role }: { role: "admin" | "doctor" }) {
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl");

    const [isPending, startTransition] = useTransition();

    const form = useForm<TLoginSchema>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    function onSubmit(values: TLoginSchema) {
        startTransition(() => {
            handleLogin({ role, ...values }, callbackUrl)
                .then((res) => {
                    if (res?.error) {
                        toast.error(res.error);
                        return;
                    }
                    form.reset();
                })
                .catch(() => toast.error("Something went wrong"));
        });
    }

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        type="text"
                                        disabled={isPending}
                                        {...field}
                                        placeholder="Enter Username"
                                        className="text-sm bg-white dark:bg-white text-black dark:text-black"
                                    />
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
                                <FormControl>
                                    <Input
                                        type="password"
                                        disabled={isPending}
                                        placeholder="Enter Password"
                                        {...field}
                                        className="text-sm bg-white dark:bg-white text-black dark:text-black"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button disabled={isPending} type="submit" className="w-full bg-[#307BC4] hover:bg-[#769cc2]">
                        Login
                    </Button>

                    <div className="flex items-center justify-center">
                        <Button type="button" variant="link">
                            Forgot Password?
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
