"use client";

import Header from "@/components/header";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import RegisterPatient from "./_components/register-patient";
import PasswordPreview from "@/components/password-preview";
import { useGetPatients } from "@/hooks/api";
import { cn } from "@/lib/utils";
import DataWrapper from "@/components/data-wrapper";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Patients" }];

export default function PatientsPage() {
    const router = useRouter();
    const { data, isLoading, isError, refetch, isRefetching } = useGetPatients({ page: 1, limit: 100 });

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
                        <RegisterPatient />
                    </div>
                </div>

                <div className="mt-6">
                    <DataWrapper isError={isError} data={data?.Patients} isLoading={isLoading}>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Patient ID</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Age</TableHead>
                                    <TableHead>Gender</TableHead>
                                    <TableHead>Phone</TableHead>
                                    <TableHead>Username</TableHead>
                                    <TableHead>Password</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {(data?.Patients || []).map((details) => (
                                    <TableRow
                                        key={details.PersonID}
                                        onClick={() => router.push(`/admin/patients/${details.patient_id}`)}
                                        className="cursor-pointer group"
                                    >
                                        <TableCell>{details.patient_id}</TableCell>
                                        <TableCell>
                                            <span className="font-semibold text-primary group-hover:underline underline-offset-4">
                                                {details.FullName}
                                            </span>
                                        </TableCell>
                                        <TableCell>{details.Age}</TableCell>
                                        <TableCell>{details.Gender}</TableCell>
                                        <TableCell>{details.PhoneNumber}</TableCell>
                                        <TableCell>{details.username}</TableCell>
                                        <TableCell className="py-2">
                                            <PasswordPreview password={details.password} />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </DataWrapper>
                </div>
            </div>
        </div>
    );
}
