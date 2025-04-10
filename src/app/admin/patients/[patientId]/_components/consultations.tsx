import DataWrapper from "@/components/data-wrapper";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetConsultationsByPatientId } from "@/hooks/api";
import { format } from "date-fns";

export default function Consultations({ patientId }: { patientId: number }) {
    const { data, isLoading, isError } = useGetConsultationsByPatientId(patientId);

    return (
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
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {(data || []).map((details) => (
                                    <TableRow key={details.id}>
                                        <TableCell>{details.id}</TableCell>
                                        <TableCell>
                                            {details.Date ? format(new Date(details.Date), "MMM d, yyyy") : "-"}
                                        </TableCell>
                                        <TableCell>{details.Time}</TableCell>
                                        <TableCell>{details.doctor_name}</TableCell>
                                        <TableCell>{details.condition_description}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </DataWrapper>
                </div>
            </CardContent>
        </Card>
    );
}
