"use client";

import Header from "@/components/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CalendarClock, Clock, Phone, User2, ArrowLeft } from "lucide-react";
import Events from "./events";
import Consultations from "./consultations";
import { useGetConsultationById } from "@/hooks/api";
import { format } from "date-fns";
import DataWrapper from "@/components/data-wrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Data({ consultationId }: { consultationId: number }) {
    const { data, isLoading, isError } = useGetConsultationById(consultationId);

    return (
        <div>
            <Header
                breadcrumps={[
                    { label: "Home", href: "#" },
                    { label: "Patients", href: "/patients" },
                    { label: isLoading ? "Loading..." : data?.full_name || `Consultation ${consultationId}` },
                ]}
            />

            <div className="p-4">
                <Link href="/patients">
                    <Button variant="outline">
                        <ArrowLeft />
                        Back to Patients
                    </Button>
                </Link>
            </div>

            <div className="flex-1 p-6 px-4 flex flex-col gap-6">
                <DataWrapper isError={isError} data={data} isLoading={isLoading}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-16 bg-muted text-muted-foreground rounded-full flex items-center justify-center">
                                <User2 className="size-8" />
                            </div>

                            <div>
                                <div className="flex items-center gap-3">
                                    <p className="text-lg font-semibold">{data?.full_name}</p>
                                </div>
                                <p className="text-muted-foreground">Consulation ID: {consultationId}</p>
                            </div>
                        </div>
                    </div>

                    <Separator className="opacity-80" />

                    <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                        {[
                            { label: "Age", value: data?.age, icon: CalendarClock },
                            { label: "Phone Number", value: data?.phoneNumber, icon: Phone },
                            { label: "Gender", value: "-", icon: User2 },
                            {
                                label: "Last Visit",
                                value: data?.date_time ? format(data.date_time, "MMM d, yyyy, HH:mm") : "-",
                                icon: Clock,
                            },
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
                                <Consultations patientId={data?.patient_id} />
                            </TabsContent>
                            <TabsContent value="events">
                                <Events patientId={data?.patient_id} />
                            </TabsContent>
                        </div>
                    </Tabs>
                </DataWrapper>
            </div>
        </div>
    );
}
