import { useState } from "react";
import DataWrapper from "@/components/data-wrapper";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetConsultationsByPatientId } from "@/hooks/api";
import { formatDate, formatTime } from "@/lib/date-utils";
import { Badge } from "@/components/ui/badge";
import Prescriptions from "@/app/(doctor)/consultations/[consultationId]/_components/consultations/prescriptions";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";

export default function Consultations({ patientId }: { patientId: number }) {
    const { data, isLoading, isError } = useGetConsultationsByPatientId(patientId);
    const [selectedConsultationId, setSelectedConsultationId] = useState<number | null>(null);
    const [isPrescriptionOpen, setIsPrescriptionOpen] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const queryClient = useQueryClient();

    const handleViewPrescription = (consultationId: number) => {
        setSelectedConsultationId(consultationId);
        setIsPrescriptionOpen(true);
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await queryClient.invalidateQueries({
            queryKey: queryKeys.consultations.byPatientId(patientId),
        });
        setIsRefreshing(false);
    };

    const sortedData = (data || []).slice().sort((a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime());

    return (
        <>
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Consultation History</CardTitle>
                            <CardDescription>All medical consultations by this patient</CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
                            <RefreshCw className={`size-4 ${isRefreshing ? "animate-spin" : ""}`} />
                        </Button>
                    </div>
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
                                            <TableCell className="whitespace-normal wrap-break-word max-w-50">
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
                                            <TableCell className="whitespace-normal wrap-break-word max-w-50">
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
