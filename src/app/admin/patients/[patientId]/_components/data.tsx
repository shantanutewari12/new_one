"use client";
import Header from "@/components/header";
import PatientDetails from "./patient-details";
import Consultations from "./consultations";
import CreateConsultation from "./create-consultation";
import { User2, ArrowLeft } from "lucide-react";
import { useGetPatientById } from "@/hooks/api";
import DataWrapper from "@/components/data-wrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Data({ patientId }: { patientId: number }) {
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
            <div className="p-4">
                <Link href="/admin/patients">
                    <Button variant="outline">
                        <ArrowLeft />
                        Back to Patients
                    </Button>
                </Link>
            </div>
            <DataWrapper data={data} isLoading={isLoading} isError={isError}>
                <div className="flex-1 p-4 sm:p-6 sm:px-4 flex flex-col gap-6 animate-fade-in-up">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-14 sm:size-16 bg-muted text-muted-foreground/80 dark:text-muted-foreground rounded-full flex items-center justify-center shrink-0">
                                <User2 className="size-7 sm:size-8" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3">
                                    <p className="text-base sm:text-lg font-semibold">{data?.FullName}</p>
                                </div>
                                <p className="text-muted-foreground text-sm">Patient ID: {patientId}</p>
                            </div>
                        </div>
                        <div className="self-end sm:self-auto">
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
