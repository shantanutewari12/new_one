"use client";

import Header from "@/components/header";
import PatientDetails from "./_components/patient-details";
import Consultations from "./_components/consultations";
import CreateConsultation from "./_components/create-consultation";
import { User2 } from "lucide-react";
import { useGetPatientById } from "@/hooks/api";
import { use } from "react";
import DataWrapper from "@/components/data-wrapper";

export default function PatientDetailsPage({ params }: { params: Promise<{ patientId: string }> }) {
    const { patientId: patientIdString } = use(params);

    const patientId = Number(patientIdString);

    const { data, isLoading, isError } = useGetPatientById(patientId);

    return (
        <div>
            <Header
                breadcrumps={[
                    { label: "Home", href: "#" },
                    { label: "Patients", href: "/admin/patients" },
                    { label: isLoading ? "Loading..." : data?.FullName || `Patient ${patientId}` },
                ]}
            />

            <DataWrapper data={data} isLoading={isLoading} isError={isError}>
                <div className="flex-1 p-6 px-4 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-16 bg-muted text-muted-foreground/80 dark:text-muted-foreground rounded-full flex items-center justify-center">
                                <User2 className="size-8" />
                            </div>

                            <div>
                                <div className="flex items-center gap-3">
                                    <p className="text-lg font-semibold">{data?.FullName}</p>
                                </div>
                                <p className="text-muted-foreground">Patient ID: {patientId}</p>
                            </div>
                        </div>

                        <div>
                            <CreateConsultation patientId={patientId} />
                        </div>
                    </div>

                    <PatientDetails patientId={patientId} />
                    <Consultations patientId={patientId} />
                </div>
            </DataWrapper>
        </div>
    );
}
