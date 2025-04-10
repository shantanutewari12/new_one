"use client";

import Logo from "@/components/logo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginForm from "./_components/login-form";
import Image from "next/image";
import bgImage from "../../assets/bg.png";

export default function LoginPage() {
    return (
        <div className="relative h-screen overflow-hidden flex items-center justify-center bg-white w-full">
            <div className="absolute top-0 left-0 w-full h-full">
                <Image src={bgImage} alt="Background Image" fill className="object-cover" priority />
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
                    <Tabs defaultValue="admin-login" className="w-full flex flex-col items-center">
                        <TabsList className="mb-4 justify-end bg-blue-200 dark:bg-blue-200 w-full">
                            <TabsTrigger value="admin-login" className="hover:bg-blue-300 focus:bg-blue-400 mr-8">
                                Admin Login
                            </TabsTrigger>
                            <TabsTrigger value="user-login" className="hover:bg-blue-300 focus:bg-blue-400">
                                User Login
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="admin-login" className="w-full">
                            <LoginForm role="admin" />
                        </TabsContent>
                        <TabsContent value="user-login" className="w-full">
                            <LoginForm role="doctor" />
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
