"use client";

import Header from "@/components/header";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Pencil, RefreshCcw } from "lucide-react";
import { useState } from "react";
import UpdateConsultation from "./_components/update-consultation";
import { useGetAllConsultations } from "@/hooks/api";
import { cn } from "@/lib/utils";
import DataWrapper from "@/components/data-wrapper";
import { format } from "date-fns";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Consultations" }];

export default function Consultations() {
    const { data, isLoading, isError, refetch, isRefetching } = useGetAllConsultations();
    const [actionState, setActionState] = useState<{
        type: "update-details";
        details: NonNullable<typeof data>[number];
    } | null>(null);

    return (
        <div>
            <Header breadcrumps={breadcrumps} />

            <div className="flex-1 p-6 px-4">
                <div className="flex justify-between items-center">
                    <div className="flex-1">
                        <SearchFilter placeholder="Search by name" />
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button disabled={isRefetching} variant="outline" onClick={() => refetch()}>
                            <RefreshCcw className={cn(isRefetching && "animate-spin")} />
                        </Button>
                    </div>
                </div>

                <div className="mt-6">
                    <DataWrapper isError={isError} data={data} isLoading={isLoading}>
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
                                {(data || []).map((details) => (
                                    <TableRow key={details.id}>
                                        <TableCell>{details.full_name}</TableCell>
                                        <TableCell>
                                            {details.date_time ? format(details.date_time, "MMM d, yyyy") : ""}
                                        </TableCell>
                                        <TableCell>
                                            {details.date_time ? format(details.date_time, "HH:mm") : ""}
                                        </TableCell>
                                        <TableCell>{details.doctor_name}</TableCell>
                                        <TableCell>{details.condition_description}</TableCell>
                                        <TableCell className="py-2 text-right">
                                            <Button
                                                onClick={() =>
                                                    setActionState({ type: "update-details", details: details })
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
                    </DataWrapper>
                </div>

                <UpdateConsultation
                    isOpen={actionState?.type === "update-details"}
                    onClose={() => setActionState(null)}
                    dateTime={actionState?.details.date_time}
                    doctorId={actionState?.details.doctor_id}
                    patientName={actionState?.details.full_name}
                    conditionDescription={actionState?.details.condition_description}
                    consultationId={actionState?.details.id}
                />
            </div>
        </div>
    );
}
