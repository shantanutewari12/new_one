"use client";

import { TableCell, TableHead, TableHeader, TableRow, Table, TableBody } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Eye } from "lucide-react";
import { useState } from "react";
import { useGetConsultationsByPatientId } from "@/hooks/api";
import DataWrapper from "@/components/data-wrapper";
import { useGetPrescriptionsByPatientId } from "@/hooks/api/prescriptions";
import { Skeleton } from "@/components/ui/skeleton";
import AddPrescription from "@/components/prescriptions/add-prescription";
import { formatDate, formatTime } from "@/lib/date-utils";

export default function Consultations({ patientId }: { patientId: number | undefined }) {
    const [isAddPrescriptionOpen, setIsAddPrescriptionOpen] = useState(false);
    const [selectedConsultationId, setSelectedConsultationId] = useState<number | null>(null);

    const { data, isLoading, isError } = useGetConsultationsByPatientId(patientId);
    const { data: prescriptions, isLoading: isPrescriptionsLoading } = useGetPrescriptionsByPatientId(patientId);

    const handleOpenPrescription = (consultationId: number) => {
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

    const sortedConsultations = [...(data || [])].sort((a, b) => {
        const dateA = new Date(a.Date ?? a.date_time ?? 0).getTime();
        const dateB = new Date(b.Date ?? b.date_time ?? 0).getTime();
        return dateB - dateA;
    });

    const latestConsultationId = sortedConsultations[0]?.id ?? null;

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
                        {sortedConsultations.map((details) => {
                            const isLatest = details.id === latestConsultationId;
                            const hasRx = hasPrescription(details.id);

                            return (
                                <TableRow key={details.id}>
                                    <TableCell>{details.id}</TableCell>
                                    <TableCell>{formatDate(details.Date)}</TableCell>
                                    <TableCell>{formatTime(details.Time)}</TableCell>
                                    <TableCell>{details.condition_description}</TableCell>
                                    <TableCell className="whitespace-normal break-words max-w-[200px]">
                                        {details.diagnosis}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <div className="flex">
                                                <p className="text-muted-foreground pr-1">Date: </p>
                                                {formatDate(details.last_seizure) || "-"}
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
                                        ) : hasRx ? (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="w-40"
                                                onClick={() => handleOpenPrescription(details.id)}
                                            >
                                                <Eye /> View Prescription
                                            </Button>
                                        ) : isLatest ? (
                                            <Button
                                                onClick={() => handleOpenPrescription(details.id)}
                                                size="sm"
                                                variant="default"
                                                className="w-40"
                                            >
                                                <Plus />
                                                Add Prescription
                                            </Button>
                                        ) : (
                                            <span className="text-muted-foreground text-sm">No prescription</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </DataWrapper>

            <AddPrescription
                isOpen={isAddPrescriptionOpen}
                onClose={handleCloseAddPrescription}
                consultationId={selectedConsultationId}
                isLatest={selectedConsultationId === latestConsultationId}
            />
        </div>
    );
}
