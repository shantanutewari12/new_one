"use client";

import Header from "@/components/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CalendarClock, Clock, Phone, User2 } from "lucide-react";
import Events from "./_components/events";
import Consultations from "./_components/consultations";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Patients", href: "/patients" }, { label: "Patient #12" }];

export default function PatientDetailsPage() {
    return (
        <div>
            <Header breadcrumps={breadcrumps} />

            <div className="flex-1 p-6 px-4 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-16 bg-muted text-muted-foreground rounded-full flex items-center justify-center">
                            <User2 className="size-8" />
                        </div>

                        <div>
                            <div className="flex items-center gap-3">
                                <p className="text-lg font-semibold">John Doe</p>
                            </div>
                            <p className="text-muted-foreground">Consulation ID: 1234567890</p>
                        </div>
                    </div>
                </div>

                <Separator className="opacity-80" />

                <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                    {[
                        { label: "Age", value: "20", icon: CalendarClock },
                        { label: "Phone Number", value: "+1234567890", icon: Phone },
                        { label: "Gender", value: "Male", icon: User2 },
                        { label: "Last Visit", value: "2024-01-01 • 09:30 AM", icon: Clock },
                    ].map(({ icon: Icon, label, value }, index) => (
                        <div key={index} className="flex items-center">
                            <Icon className="size-4 text-muted-foreground mr-3" />
                            <div className="w-28 mr-1">{label}</div>
                            <div className="text-muted-foreground"> {value}</div>
                        </div>
                    ))}
                </div>

                <Separator className="opacity-80" />

                <Tabs defaultValue="consultations">
                    <TabsList>
                        <TabsTrigger value="consultations" className="px-4">
                            Consultation History
                        </TabsTrigger>
                        <TabsTrigger value="events" className="px-4">
                            Patient Events
                        </TabsTrigger>
                    </TabsList>
                    <div className="mt-4">
                        <TabsContent value="consultations">
                            <Consultations />
                        </TabsContent>
                        <TabsContent value="events">
                            <Events />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
