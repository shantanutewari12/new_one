"use client";

import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Pencil, RefreshCcw, Pill } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import UpdateConsultation from "./update-consultation";
import UpdatePrescription from "@/components/prescriptions/update-prescription";
import { useGetAllConsultations } from "@/hooks/api";
import { cn } from "@/lib/utils";
import DataWrapper from "@/components/data-wrapper";
import { formatDate, formatTime } from "@/lib/date-utils";

export default function Data() {
    const { data, isLoading, isError, refetch, isRefetching } = useGetAllConsultations();
    const [searchValue, setSearchValue] = useState("");
    const [actionState, setActionState] = useState<{
        type: "update-details" | "update-prescription";
        details: NonNullable<typeof data>[number];
    } | null>(null);

    const filteredConsultations =
        data?.filter((consultation) => consultation.full_name.toLowerCase().includes(searchValue.toLowerCase())) || [];

    return (
        <>
            <div className="flex justify-between items-center">
                <div className="flex-1">
                    <SearchFilter placeholder="Search by name" onChange={setSearchValue} value={searchValue} />
                </div>

                <div className="flex justify-end gap-3">
                    <Button disabled={isRefetching} variant="outline" onClick={() => refetch()}>
                        <RefreshCcw className={cn(isRefetching && "animate-spin")} />
                    </Button>
                </div>
            </div>

            <div className="mt-6">
                <DataWrapper
                    isError={isError}
                    data={data}
                    isLoading={isLoading}
                    noDataText="Consultation is not created yet"
                    errorText="Consultation is not created yet"
                >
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
                            {filteredConsultations.map((details) => (
                                <TableRow key={details.id} className="hover:bg-muted/50">
                                    <TableCell className="font-medium">
                                        <Link
                                            href={`/admin/consultations/${details.id}`}
                                            className="block w-full cursor-pointer"
                                        >
                                            {details.full_name}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        <Link
                                            href={`/admin/consultations/${details.id}`}
                                            className="block w-full cursor-pointer"
                                        >
                                            {formatDate(details.Date)}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        <Link
                                            href={`/admin/consultations/${details.id}`}
                                            className="block w-full cursor-pointer"
                                        >
                                            {formatTime(details.Time)}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        <Link
                                            href={`/admin/consultations/${details.id}`}
                                            className="block w-full cursor-pointer"
                                        >
                                            {details.doctor_name}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        <Link
                                            href={`/admin/consultations/${details.id}`}
                                            className="block w-full cursor-pointer"
                                        >
                                            {details.condition_description}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="py-2 text-right">
                                        <div className="flex gap-1 justify-end">
                                            <Button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActionState({ type: "update-details", details: details });
                                                }}
                                                variant="ghost"
                                                size="icon"
                                                title="Edit Consultation"
                                            >
                                                <Pencil />
                                            </Button>
                                            <Button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActionState({ type: "update-prescription", details: details });
                                                }}
                                                variant="ghost"
                                                size="icon"
                                                title="Manage Prescriptions"
                                            >
                                                <Pill />
                                            </Button>
                                        </div>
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

            <UpdatePrescription
                isOpen={actionState?.type === "update-prescription"}
                onClose={() => setActionState(null)}
                consultationId={actionState?.details.id}
            />
        </>
    );
}
