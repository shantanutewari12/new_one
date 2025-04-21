"use client";

import { TableCell, TableHead, TableHeader, TableRow, Table, TableBody } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Eye } from "lucide-react";
import { useState } from "react";
import Prescriptions from "./prescriptions";
import { useGetConsultationsByPatientId } from "@/hooks/api";
import DataWrapper from "@/components/data-wrapper";
import { format } from "date-fns";
import { useGetPrescriptionsByPatientId } from "@/hooks/api/prescriptions";
import { Skeleton } from "@/components/ui/skeleton";
import AddPrescription from "@/components/prescriptions/add-prescription";
import { formatDate } from "@/lib/date-utils";

export default function Consultations({ patientId }: { patientId: number | undefined }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isAddPrescriptionOpen, setIsAddPrescriptionOpen] = useState(false);

    const { data, isLoading, isError } = useGetConsultationsByPatientId(patientId);
    const { data: prescriptions, isLoading: isPrescriptionsLoading } = useGetPrescriptionsByPatientId(patientId);

    const [selectedConsultationId, setSelectedConsultationId] = useState<number | null>(null);

    const handleOpenPrescription = (consultationId: number) => {
        setSelectedConsultationId(consultationId);
        setIsOpen(true);
    };

    const handleClosePrescription = () => {
        setSelectedConsultationId(null);
        setIsOpen(false);
    };

    const handleOpenAddPrescription = (consultationId: number) => {
        setSelectedConsultationId(consultationId);
        setIsAddPrescriptionOpen(true);
    };

    const handleCloseAddPrescription = () => {
        setIsAddPrescriptionOpen(false);
    };

    function hasPrescription(consultationId: number) {
        return (prescriptions || [])?.some(({ prescriptions }) =>
            (prescriptions || []).some(({ consultation_id }) => consultation_id === consultationId)
        );
    }

    return (
        <div>
            <DataWrapper isError={isError} data={data} isLoading={isLoading}>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Time</TableHead>
                            <TableHead>Condition</TableHead>
                            <TableHead>Diagnosis</TableHead>
                            <TableHead>Last Seizure</TableHead>
                            <TableHead>Remarks</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {(data || []).map((details) => (
                            <TableRow key={details.id}>
                                <TableCell>{details.id}</TableCell>
                                <TableCell>{details.date_time ? formatDate(details.date_time) : ""}</TableCell>
                                <TableCell>{details.date_time ? format(details.date_time, "HH:mm") : ""}</TableCell>
                                <TableCell>{details.condition_description}</TableCell>

                                <TableCell className="whitespace-normal break-words max-w-[200px]">
                                    {details.diagnosis}
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <div className="flex">
                                            <p className="text-muted-foreground pr-1">Date: </p>
                                            {details.last_seizure ? formatDate(details.last_seizure) : "-"}
                                        </div>
                                        <div className="flex">
                                            <p className="text-muted-foreground pr-1">Frequency: </p>
                                            {details.frequency_during_last_seizure || "-"}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="whitespace-normal break-words max-w-[200px]">
                                    {details.remarks}
                                </TableCell>

                                <TableCell className="py-3">
                                    {isPrescriptionsLoading ? (
                                        <Skeleton className="w-40 h-8" />
                                    ) : hasPrescription(details.id) ? (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="w-40"
                                            onClick={() => handleOpenPrescription(details.id)}
                                        >
                                            <Eye /> View Prescription
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={() => handleOpenAddPrescription(details.id)}
                                            size="sm"
                                            variant="default"
                                            className="w-40"
                                        >
                                            <Plus />
                                            Add Prescription
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </DataWrapper>

            <Prescriptions isOpen={isOpen} onClose={handleClosePrescription} consultationId={selectedConsultationId} />
            <AddPrescription
                isOpen={isAddPrescriptionOpen}
                onClose={handleCloseAddPrescription}
                consultationId={selectedConsultationId}
            />
        </div>
    );
}
