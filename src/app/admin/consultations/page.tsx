"use client";

import Header from "@/components/header";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Pencil, RefreshCcw } from "lucide-react";
import { useState } from "react";
import UpdateConsultation from "./_components/update-consultation";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Consultations" }];

export type Details = {
    id: string;
    patientId: string;
    patientName: string;
    date: string;
    time: string;
    doctorId: string;
    doctorName: string;
    condition: string;
};

export default function Consultations() {
    const [actionState, setActionState] = useState<{ type: "update-details"; details: Details } | null>(null);

    return (
        <div>
            <Header breadcrumps={breadcrumps} />

            <div className="flex-1 p-6 px-4">
                <div className="flex justify-between items-center">
                    <div className="flex-1">
                        <SearchFilter placeholder="Search by name" />
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button variant="outline">
                            <RefreshCcw />
                        </Button>
                    </div>
                </div>

                <div className="mt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Patient</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead>Doctor</TableHead>
                                <TableHead>Condition</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Array.from({ length: 20 }).map((_, index) => (
                                <TableRow key={index}>
                                    <TableCell>John Doe</TableCell>
                                    <TableCell>2024-01-01</TableCell>
                                    <TableCell>10:00 AM</TableCell>
                                    <TableCell>Dr. Smith</TableCell>
                                    <TableCell>Bipolar Disorder</TableCell>
                                    <TableCell className="py-2 text-right">
                                        <Button
                                            onClick={() =>
                                                setActionState({
                                                    type: "update-details",
                                                    details: {
                                                        id: "1",
                                                        patientId: "1",
                                                        patientName: "John Doe",
                                                        date: "2024-01-01",
                                                        time: "10:00 AM",
                                                        doctorId: "1",
                                                        doctorName: "Dr. Smith",
                                                        condition: "Bipolar Disorder",
                                                    },
                                                })
                                            }
                                            variant="ghost"
                                            size="icon"
                                        >
                                            <Pencil />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <UpdateConsultation
                    isOpen={actionState?.type === "update-details"}
                    onClose={() => setActionState(null)}
                    details={actionState?.details}
                />
            </div>
        </div>
    );
}
