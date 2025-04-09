"use client";

import { TableCell, TableHead, TableHeader, TableRow, Table, TableBody } from "@/components/ui/table";

export default function Events() {
    return (
        <div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Event Type</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Measures Taken</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Date & Time</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Array.from({ length: 8 }).map((_, index) => (
                        <TableRow key={index}>
                            <TableCell>Seizure</TableCell>
                            <TableCell>Generalized tonic-clonic seizure</TableCell>
                            <TableCell>Emergency medication administered</TableCell>
                            <TableCell>45 min</TableCell>
                            <TableCell>2025-04-01 09:30 AM</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
