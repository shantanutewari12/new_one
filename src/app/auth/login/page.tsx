"use client";

import Logo from "@/components/logo";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormMessage, Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { handleLogin } from "@/server/actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Loader2 } from "lucide-react";
import { UserRole } from "@/server";

const LoginSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});

type TLoginSchema = z.infer<typeof LoginSchema>;

export default function LoginPage() {
    const { mutate: login, isPending } = useMutation({ mutationFn: handleLogin });

    const router = useRouter();

    const form = useForm<TLoginSchema>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    function onSubmit(values: TLoginSchema) {
        login(values, {
            onError: (error) => {
                toast.error(error?.message?.split(" Read more")?.[0] || "Something went wrong");
            },
            onSuccess: (data) => {
                toast.success("Login successful");
                if (data?.role === UserRole.ADMIN) {
                    router.replace("/admin/patients");
                } else if (data?.role === UserRole.DOCTOR) {
                    router.replace("/consultations");
                } else {
                    router.replace("/");
                }
            },
        });
    }

    return (
        <div className="relative h-screen overflow-hidden flex items-center justify-center bg-white w-full">
            <div className="absolute top-0 left-0 w-full h-full">
                <Image src="/images/bg.png" alt="Background Image" fill className="object-cover" priority />
            </div>

            <div className="absolute top-0 left-0 w-full h-full bg-blue-500 opacity-80">
                <div className="absolute w-[300px] h-[300px] bg-blue-300 rounded-full blur-[100px] top-[30%] left-[15%]"></div>
                <div className="absolute w-[350px] h-[350px] bg-blue-200 rounded-full blur-[150px] top-[50%] left-[60%]"></div>
            </div>
            <div className="relative z-10 p-6 rounded-xl w-full max-w-[350px] bg-blue-100 shadow-lg mx-auto flex flex-col items-center justify-center">
                <div className="pt-3 mb-8">
                    <Logo className="size-24" />
                </div>
                <div className="w-full px-6 flex flex-col">
                    <h2 className="text-lg text-center text-black font-bold mb-6">Welcome Back!</h2>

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
                                                <PasswordInput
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

                                <Button
                                    disabled={isPending}
                                    type="submit"
                                    className="w-full bg-[#307BC4] hover:bg-[#769cc2] flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    {isPending && <Loader2 className="animate-spin size-4" />}
                                    {isPending ? "Logging in..." : "Login"}
                                </Button>

                                <div className="flex items-center justify-center">
                                    <Button type="button" variant="link">
                                        Forgot Password?
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    );
}
