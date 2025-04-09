"use client";

import Header from "@/components/header";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Medications" }];

export default function PatientsPage() {
    const router = useRouter();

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
                                <TableHead>Patient ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead>Condition</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Array.from({ length: 20 }).map((_, index) => (
                                <TableRow
                                    key={index}
                                    onClick={() => router.push(`/patients/${index}`)}
                                    className="cursor-pointer group"
                                >
                                    <TableCell>143</TableCell>
                                    <TableCell>
                                        <span className="font-semibold text-primary group-hover:underline underline-offset-4">
                                            John Doe
                                        </span>
                                    </TableCell>
                                    <TableCell>2024-01-01</TableCell>
                                    <TableCell>10:00 AM</TableCell>
                                    <TableCell>Bipolar Disorder</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
