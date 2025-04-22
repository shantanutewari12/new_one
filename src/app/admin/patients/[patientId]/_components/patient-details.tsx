"use client";

import PasswordPreview from "@/components/password-preview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarClock, KeyRound, Phone, User2, Activity, AtSign } from "lucide-react";
import { useGetPatientById } from "@/hooks/api";
import { useGetConsultationsByPatientId } from "@/hooks/api/consultations";

export default function PatientDetails({ patientId }: { patientId: number }) {
    const { data, isLoading: isLoadingPatient } = useGetPatientById(patientId);
    const { data: consultations, isLoading: isLoadingConsultations } = useGetConsultationsByPatientId(patientId);
    const consultationCount = consultations?.length || 0;

    return (
        <div className="grid grid-cols-3 gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Patient Details</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoadingPatient ? (
                        <div className="flex justify-center py-4">Loading patient details...</div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "Age", value: data?.Age, icon: CalendarClock },
                                { label: "Phone Number", value: data?.PhoneNumber, icon: Phone },
                                { label: "Gender", value: data?.Gender, icon: User2 },
                            ].map(({ icon: Icon, label, value }, index) => (
                                <div key={index} className="flex items-center">
                                    <Icon className="size-4 text-muted-foreground mr-3" />
                                    <div className="w-28 mr-1">{label}</div>
                                    <div className="text-muted-foreground"> {value}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Account Details</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoadingPatient ? (
                        <div className="flex justify-center py-4">Loading account details...</div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "Username", value: data?.username, icon: AtSign },
                                {
                                    label: "Password",
                                    value: <PasswordPreview password={data?.password || ""} />,
                                    icon: KeyRound,
                                },
                            ].map(({ icon: Icon, label, value }, index) => (
                                <div key={index} className="flex items-center">
                                    <Icon className="size-4 text-muted-foreground mr-3" />
                                    <div className="w-28 mr-1">{label}</div>
                                    <div className="text-muted-foreground"> {value}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Health Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center">
                        <Activity className="size-10 text-muted-foreground/70" />
                        <div className="mt-2 text-muted-foreground">
                            {isLoadingConsultations ? (
                                "Loading consultation data..."
                            ) : (
                                <>
                                    {consultationCount} consultation record{consultationCount !== 1 ? "s" : ""}{" "}
                                    available
                                </>
                            )}
                        </div>
                        {/* <Button variant="link" size="sm">
                            View Details <ArrowRight />
                        </Button> */}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
