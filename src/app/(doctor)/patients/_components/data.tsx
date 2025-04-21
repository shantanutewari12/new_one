"use client";

import { useState } from "react";
import DataWrapper from "@/components/data-wrapper";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { useGetConsultationsByDoctorId } from "@/hooks/api";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Data({ doctorId }: { doctorId: number }) {
    const router = useRouter();
    const { data: consultations, isLoading, isError, refetch, isRefetching } = useGetConsultationsByDoctorId(doctorId);
    const [searchValue, setSearchValue] = useState("");

    const filteredConsultations =
        consultations?.filter(
            (consultation) =>
                consultation.full_name.toLowerCase().includes(searchValue.toLowerCase()) ||
                consultation.patient_id.toString().includes(searchValue)
        ) || [];

    return (
        <>
            <div className="flex justify-between items-center">
                <div className="flex-1">
                    <SearchFilter
                        placeholder="Search by name or patient ID"
                        onChange={setSearchValue}
                        value={searchValue}
                    />
                </div>

                <div className="flex justify-end gap-3">
                    <Button disabled={isRefetching} variant="outline" onClick={() => refetch()}>
                        <RefreshCcw className={cn(isRefetching && "animate-spin")} />
                    </Button>
                </div>
            </div>

            <div className="mt-6">
                <DataWrapper isError={isError} data={consultations} isLoading={isLoading}>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Patient ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead>Condition</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredConsultations.map((details) => (
                                <TableRow
                                    key={details.id}
                                    onClick={() => router.push(`/patients/${details.id}`)}
                                    className="cursor-pointer group"
                                >
                                    <TableCell>{details.patient_id}</TableCell>
                                    <TableCell>
                                        <span className="font-semibold text-primary group-hover:underline underline-offset-4">
                                            {details.full_name}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        {details.date_time ? format(details.date_time, "MMM d, yyyy") : ""}
                                    </TableCell>
                                    <TableCell>{details.date_time ? format(details.date_time, "HH:mm") : ""}</TableCell>
                                    <TableCell>{details.condition_description}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </DataWrapper>
            </div>
        </>
    );
}
