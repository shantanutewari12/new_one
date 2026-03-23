import { useState } from "react";
import DataWrapper from "@/components/data-wrapper";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetConsultationsByPatientId } from "@/hooks/api";
import { formatDate, formatTime } from "@/lib/date-utils";
import { Badge } from "@/components/ui/badge";
import Prescriptions from "@/app/(doctor)/consultations/[consultationId]/_components/consultations/prescriptions";

export default function Consultations({ patientId }: { patientId: number }) {
    const { data, isLoading, isError } = useGetConsultationsByPatientId(patientId);
    const [selectedConsultationId, setSelectedConsultationId] = useState<number | null>(null);
    const [isPrescriptionOpen, setIsPrescriptionOpen] = useState(false);

    const handleViewPrescription = (consultationId: number) => {
        setSelectedConsultationId(consultationId);
        setIsPrescriptionOpen(true);
    };

    const sortedData = (data || []).slice().sort((a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime());

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Consultation History</CardTitle>
                    <CardDescription>All medical consultations by this patient</CardDescription>
                </CardHeader>
                <CardContent>
                    <div>
                        <DataWrapper data={data} isLoading={isLoading} isError={isError}>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Time</TableHead>
                                        <TableHead>Doctor</TableHead>
                                        <TableHead>Condition</TableHead>
                                        <TableHead>Diagnosis</TableHead>
                                        <TableHead>Last Seizure</TableHead>
                                        <TableHead>Remarks</TableHead>
                                        <TableHead>Prescription</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sortedData.map((details) => (
                                        <TableRow key={details.id}>
                                            <TableCell>{details.id}</TableCell>
                                            <TableCell>{formatDate(details.Date)}</TableCell>
                                            <TableCell>{formatTime(details.Time)}</TableCell>
                                            <TableCell>{details.doctor_name}</TableCell>
                                            <TableCell>{details.condition_description}</TableCell>
                                            <TableCell className="whitespace-normal break-words max-w-[200px]">
                                                {details.diagnosis}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <div className="flex">
                                                        <p className="text-muted-foreground pr-1">Date: </p>
                                                        {formatDate(details.last_seizure)}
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
                                            <TableCell>
                                                <Badge
                                                    variant="outline"
                                                    className="cursor-pointer hover:bg-accent transition-colors text-sm font-normal px-3 py-1.5"
                                                    onClick={() => handleViewPrescription(details.id)}
                                                >
                                                    View Prescription
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </DataWrapper>
                    </div>
                </CardContent>
            </Card>

            <Prescriptions
                isOpen={isPrescriptionOpen}
                onClose={setIsPrescriptionOpen}
                consultationId={selectedConsultationId}
                isLatest={selectedConsultationId === sortedData[0]?.id}
            />
        </>
    );
}
