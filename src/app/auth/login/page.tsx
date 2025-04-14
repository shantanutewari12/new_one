"use client";

import Logo from "@/components/logo";
import LoginForm from "./_components/login-form";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = [
    { label: "Admin Login", value: "admin" },
    { label: "Doctor Login", value: "doctor" },
] as const;

export default function LoginPage() {
    const [activeTab, setActiveTab] = useState<"admin" | "doctor">("admin");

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
                    <div className="mb-6 w-full bg-blue-200 p-1 rounded-md grid grid-cols-2 gap-1">
                        {tabs.map((tab) => (
                            <div
                                key={tab.value}
                                onClick={() => setActiveTab(tab.value)}
                                className={cn(
                                    "cursor-pointer transition-all duration-200 hover:bg-blue-300 font-medium text-black text-center rounded-md py-1.5",
                                    activeTab === tab.value && "bg-white hover:bg-white"
                                )}
                            >
                                {tab.label}
                            </div>
                        ))}
                    </div>

                    <LoginForm role={activeTab} />
                </div>
            </div>
        </div>
    );
}
