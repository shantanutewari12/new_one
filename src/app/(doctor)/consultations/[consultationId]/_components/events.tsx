"use client";

import DataWrapper from "@/components/data-wrapper";
import { TableCell, TableHead, TableHeader, TableRow, Table, TableBody } from "@/components/ui/table";
import { useGetEventsByPatientId } from "@/hooks/api";
import { formatDate, formatTime } from "@/lib/date-utils";

export default function Events({ patientId }: { patientId: number | undefined }) {
    const { data, isLoading, isError } = useGetEventsByPatientId(patientId);

    return (
        <div>
            <DataWrapper isError={isError} data={data} isLoading={isLoading}>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Event Type</TableHead>
                            <TableHead>Measures Taken</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Time</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {(data || []).map((details) => (
                            <TableRow key={details.event_id}>
                                <TableCell>{details.event_name}</TableCell>
                                <TableCell>{details.measures_taken}</TableCell>
                                <TableCell>{details.duration_minutes} min</TableCell>
                                <TableCell>{formatDate(details.event_date)}</TableCell>
                                <TableCell>{formatTime(details.event_date)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </DataWrapper>
        </div>
    );
}
