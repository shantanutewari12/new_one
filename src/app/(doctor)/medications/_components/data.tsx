"use client";

import DataWrapper from "@/components/data-wrapper";
import UpdatePrescription from "@/components/prescriptions/update-prescription";
import SearchFilter from "@/components/search-filter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { useGetPrescriptionsByDoctorId } from "@/hooks/api/prescriptions";
import { cn } from "@/lib/utils";
import { Pencil, RefreshCcw } from "lucide-react";
import { useState } from "react";

export default function Data({ doctorId }: { doctorId: number }) {
    const { data, isLoading, isError, refetch, isRefetching } = useGetPrescriptionsByDoctorId(doctorId);
    const [searchValue, setSearchValue] = useState("");

    const [actionState, setActionState] = useState<{
        type: "update-details";
        consultationId?: number;
        details: NonNullable<typeof data>[number];
    } | null>(null);

    const filteredData =
        data?.filter((item) => {
            const patientNameMatch = item.consultation.full_name.toLowerCase().includes(searchValue.toLowerCase());
            const patientIdMatch = item.consultation.patient_id.toString().includes(searchValue);
            const medicineMatch = item.prescriptions.some((prescription) =>
                prescription.medicine_name.toLowerCase().includes(searchValue.toLowerCase())
            );

            return patientNameMatch || patientIdMatch || medicineMatch;
        }) || [];

    return (
        <>
            <div className="flex justify-between items-center">
                <div className="flex-1">
                    <SearchFilter
                        placeholder="Search by name, patient ID or medicine"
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
                <DataWrapper data={data} isLoading={isLoading} isError={isError}>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Patient ID</TableHead>
                                <TableHead>Patient Name</TableHead>
                                <TableHead>Condition</TableHead>
                                <TableHead>Prescription Details</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredData.map((details, index) => (
                                <TableRow key={index} className="group">
                                    <TableCell>{details.consultation.patient_id}</TableCell>
                                    <TableCell>{details.consultation.full_name}</TableCell>
                                    <TableCell>{details.consultation.condition_description}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1.5">
                                            {details.prescriptions.map((prescription) => (
                                                <ShowPrescriptionDetails
                                                    key={`${index}-${prescription.prescription_id}`}
                                                    {...prescription}
                                                />
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-2 text-right">
                                        <Button
                                            onClick={() =>
                                                setActionState({
                                                    type: "update-details",
                                                    details,
                                                    consultationId: details.consultation.consultation_id,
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
                </DataWrapper>
            </div>

            <UpdatePrescription
                consultationId={actionState?.consultationId}
                isOpen={actionState?.type === "update-details"}
                onClose={() => setActionState(null)}
            />
        </>
    );
}

function ShowPrescriptionDetails(details: {
    medicine_name: string;
    dosage: string;
    meal_type: string;
    quantity: number;
    time_to_take: string;
    unit: string;
}) {
    return (
        <div className="grid grid-cols-2 gap-2 border rounded-md p-2">
            <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{details.medicine_name}</span>
                <span className="text-xs text-muted-foreground">
                    {details.dosage} {details.unit}
                </span>
                <span className="text-xs">Qty: {details.quantity}</span>
            </div>
            <div className="flex items-center gap-2">
                <Badge variant="secondary" className="border-border">
                    {details.meal_type}
                </Badge>
                <span className="text-xs">{details.time_to_take}</span>
            </div>
        </div>
    );
}
