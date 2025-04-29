"use client";

import PasswordPreview from "@/components/password-preview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarClock, KeyRound, Phone, User2, Activity, AtSign } from "lucide-react";
import { useGetPatientById } from "@/hooks/api";
import { useGetConsultationsByPatientId } from "@/hooks/api/consultations";
import DataWrapper from "@/components/data-wrapper";

export default function PatientDetails({ patientId }: { patientId: number }) {
    const { data: patientData, isLoading: isLoadingPatient, isError: isPatientError } = useGetPatientById(patientId);
    const {
        data: consultations,
        isLoading: isLoadingConsultations,
        isError: isConsultationsError,
    } = useGetConsultationsByPatientId(patientId);
    const consultationCount = consultations?.length || 0;

    return (
        <div className="grid grid-cols-3 gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Patient Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <DataWrapper
                        isLoading={isLoadingPatient}
                        isError={isPatientError}
                        data={patientData}
                        noDataText="No patient details available"
                        errorText="Failed to load patient details"
                    >
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "Age", value: patientData?.Age, icon: CalendarClock },
                                { label: "Phone Number", value: patientData?.PhoneNumber, icon: Phone },
                                { label: "Gender", value: patientData?.Gender, icon: User2 },
                            ].map(({ icon: Icon, label, value }, index) => (
                                <div key={index} className="flex items-center">
                                    <Icon className="size-4 text-muted-foreground mr-3" />
                                    <div className="w-28 mr-1">{label}</div>
                                    <div className="text-muted-foreground"> {value}</div>
                                </div>
                            ))}
                        </div>
                    </DataWrapper>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Account Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <DataWrapper
                        isLoading={isLoadingPatient}
                        isError={isPatientError}
                        data={patientData}
                        noDataText="No account details available"
                        errorText="Failed to load account details"
                    >
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "Username", value: patientData?.username, icon: AtSign },
                                {
                                    label: "Password",
                                    value: <PasswordPreview password={patientData?.password || ""} />,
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
                    </DataWrapper>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Health Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <DataWrapper
                        isLoading={isLoadingConsultations}
                        isError={isConsultationsError}
                        data={consultations}
                        noDataText="No consultation records available"
                        errorText="Failed to load consultation data"
                    >
                        <div className="flex flex-col items-center">
                            <Activity className="size-10 text-muted-foreground/70" />
                            <div className="mt-2 text-muted-foreground">
                                {consultationCount} consultation record{consultationCount !== 1 ? "s" : ""} available
                            </div>
                            {/* <Button variant="link" size="sm">
                                View Details <ArrowRight />
                            </Button> */}
                        </div>
                    </DataWrapper>
                </CardContent>
            </Card>
        </div>
    );
}
