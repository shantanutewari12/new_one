"use client";

import Logo from "@/components/logo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminLoginForm from "./_components/admin-login-form";
import UserLoginForm from "./_components/user-login-form";
import { ThemeSwitcher } from "@/components/theme/theme-toggle";

export default function LoginPage() {
    return (
        <div className="relative min-h-screen w-full">
            <div className="relative z-10 flex flex-col items-center justify-center h-screen">
                <Logo className="w-20 h-20" />
                <ThemeSwitcher />
                <Tabs defaultValue="admin-login">
                    <TabsList>
                        <TabsTrigger value="admin-login">Admin Login</TabsTrigger>
                        <TabsTrigger value="user-login">User Login</TabsTrigger>
                    </TabsList>
                    <TabsContent value="admin-login">
                        <AdminLoginForm />
                    </TabsContent>
                    <TabsContent value="user-login">
                        <UserLoginForm />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
