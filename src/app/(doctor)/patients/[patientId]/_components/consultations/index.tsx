"use client";

import { TableCell, TableHead, TableHeader, TableRow, Table, TableBody } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Eye } from "lucide-react";
import { useState } from "react";
import Prescriptions from "./prescriptions";
import AddPrescription from "./add-prescription";

export default function Consultations() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAddPrescriptionOpen, setIsAddPrescriptionOpen] = useState(false);

    return (
        <div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Condition</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Array.from({ length: 8 }).map((_, index) => (
                        <TableRow key={index}>
                            <TableCell>143</TableCell>
                            <TableCell>2024-01-01</TableCell>
                            <TableCell>10:00 AM</TableCell>
                            <TableCell>Bipolar Disorder</TableCell>
                            <TableCell className="py-3">
                                {index % 3 === 0 ? (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="w-40"
                                        onClick={() => setIsOpen(true)}
                                    >
                                        <Eye /> View Prescription
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() => setIsAddPrescriptionOpen(true)}
                                        size="sm"
                                        variant="default"
                                        className="w-40"
                                    >
                                        <Plus />
                                        Add Prescription
                                    </Button>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Prescriptions isOpen={isOpen} onClose={setIsOpen} />
            <AddPrescription isOpen={isAddPrescriptionOpen} onClose={setIsAddPrescriptionOpen} />
        </div>
    );
}
