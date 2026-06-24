"use client";

import Header from "@/components/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    CalendarClock,
    Clock,
    Phone,
    User2,
    CalendarDays,
    FileChartColumnIncreasing,
    NotepadText,
    ArrowLeft,
    RefreshCw,
} from "lucide-react";
import Events from "./events";
import Consultations from "./consultations";
import { useGetConsultationById } from "@/hooks/api";
import DataWrapper from "@/components/data-wrapper";
import { formatDate } from "@/lib/date-utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";
import { useState } from "react";

export default function Data({ consultationId }: { consultationId: number }) {
    const { data, isLoading, isError } = useGetConsultationById(consultationId);
    const queryClient = useQueryClient();
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await Promise.all([
            queryClient.invalidateQueries({
                queryKey: queryKeys.consultations.byPatientId(data?.patient_id),
            }),
            queryClient.invalidateQueries({
                queryKey: queryKeys.events.byPatientId(data?.patient_id),
            }),
            queryClient.invalidateQueries({
                queryKey: queryKeys.medicationTracking.byPatientId(data?.patient_id),
            }),
        ]);
        setIsRefreshing(false);
    };

    return (
        <div>
            <Header
                breadcrumps={[
                    { label: "Home", href: "#" },
                    { label: "Consultations", href: "/consultations" },
                    { label: isLoading ? "Loading..." : data?.full_name || `Consultation ${consultationId}` },
                ]}
            />

            <div className="p-4">
                <Link href="/consultations">
                    <Button variant="outline">
                        <ArrowLeft />
                        Back to Consultations
                    </Button>
                </Link>
            </div>

            <div className="flex-1 p-4 sm:p-6 sm:px-4 flex flex-col gap-6 animate-fade-in-up">
                <DataWrapper isError={isError} data={data} isLoading={isLoading}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-14 sm:size-16 bg-muted text-muted-foreground rounded-full flex items-center justify-center shrink-0">
                                <User2 className="size-7 sm:size-8" />
                            </div>

                            <div>
                                <div className="flex items-center gap-3">
                                    <p className="text-base sm:text-lg font-semibold">{data?.full_name}</p>
                                </div>
                                <p className="text-muted-foreground text-sm">Consulation ID: {consultationId}</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Patient Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 gap-3">
                                    {[
                                        { label: "Age:", value: data?.age, icon: CalendarClock },
                                        { label: "Phone Number:", value: data?.phoneNumber, icon: Phone },
                                        {
                                            label: "Last Visit:",
                                            value: formatDate(data?.Date) || "-",
                                            icon: Clock,
                                        },
                                    ].map(({ icon: Icon, label, value }, index) => (
                                        <div key={index} className="flex items-center">
                                            <Icon className="size-4 text-muted-foreground mr-3 shrink-0" />
                                            <div className="w-28 mr-1 shrink-0">{label}</div>
                                            <div className="text-muted-foreground truncate"> {value}</div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    Last Diagnosis:{" "}
                                    <span className="text-muted-foreground">{data?.diagnosis}</span>{" "}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 gap-3">
                                    {[
                                        {
                                            label: "Seizure Date:",
                                            value: formatDate(data?.last_seizure),
                                            icon: CalendarDays,
                                        },
                                        {
                                            label: "Frequency:",
                                            value: data?.frequency_during_last_seizure,
                                            icon: FileChartColumnIncreasing,
                                        },
                                        { label: "Remarks:", value: data?.remarks, icon: NotepadText },
                                    ].map(({ icon: Icon, label, value }, index) => (
                                        <div key={index} className="flex items-center">
                                            <Icon className="size-4 text-muted-foreground mr-3 shrink-0" />
                                            <div className="w-28 mr-1 shrink-0">{label}</div>
                                            <div className="text-muted-foreground truncate"> {value}</div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <Tabs defaultValue="consultations">
                        <div className="flex items-center justify-between gap-2">
                            <TabsList className="flex-1 sm:flex-none">
                                <TabsTrigger value="consultations" className="px-2 sm:px-4 flex-1 sm:flex-none">
                                    Consultation History
                                </TabsTrigger>
                                <TabsTrigger value="events" className="px-2 sm:px-4 flex-1 sm:flex-none">
                                    Patient Events
                                </TabsTrigger>
                            </TabsList>
                            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
                                <RefreshCw className={`size-4 ${isRefreshing ? "animate-spin" : ""}`} />
                            </Button>
                        </div>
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
