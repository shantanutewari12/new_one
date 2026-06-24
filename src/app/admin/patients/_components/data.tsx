"use client";

import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import RegisterPatient from "./register-patient";
import PasswordPreview from "@/components/password-preview";
import { useGetPatients } from "@/hooks/api";
import { cn } from "@/lib/utils";
import DataWrapper from "@/components/data-wrapper";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";
import { api } from "@/server";

const PAGE_SIZE = 20;

interface PatientRowProps {
    details: NonNullable<ReturnType<typeof useGetPatients>["data"]>["Patients"][number];
    router: ReturnType<typeof useRouter>;
    queryClient: ReturnType<typeof useQueryClient>;
}

function PatientRow({ details, router, queryClient }: PatientRowProps) {
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleMouseEnter = () => {
        timeoutRef.current = setTimeout(() => {
            queryClient.prefetchQuery({
                queryKey: queryKeys.patients.getPatient(details.patient_id),
                queryFn: () => api.patients.getPatientById(details.patient_id),
            });
            queryClient.prefetchQuery({
                queryKey: queryKeys.consultations.byPatientId(details.patient_id),
                queryFn: () => api.consultations.getConsultationsByPatientId(details.patient_id),
            });
        }, 150);
    };

    const handleMouseLeave = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <TableRow
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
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
    );
}

export default function Data() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data, isLoading, isError, refetch, isRefetching } = useGetPatients({ page: 1, limit: 500 });
    const [searchValue, setSearchValue] = useState("");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const loaderRef = useRef<HTMLDivElement>(null);

    const filteredPatients = [...(data?.Patients || [])]
        .reverse()
        .filter((patient) => patient.FullName.toLowerCase().includes(searchValue.toLowerCase()));

    const visiblePatients = filteredPatients.slice(0, visibleCount);
    const hasMore = visibleCount < filteredPatients.length;

    useEffect(() => {
        setVisibleCount(PAGE_SIZE);
    }, [searchValue]);

    const handleObserver = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            const target = entries[0];
            if (target.isIntersecting && hasMore) {
                setVisibleCount((prev) => prev + PAGE_SIZE);
            }
        },
        [hasMore]
    );

    useEffect(() => {
        const observer = new IntersectionObserver(handleObserver, {
            root: null,
            rootMargin: "200px",
            threshold: 0,
        });
        if (loaderRef.current) observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [handleObserver]);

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
                            {visiblePatients.map((details) => (
                                <PatientRow
                                    key={details.PersonID}
                                    details={details}
                                    router={router}
                                    queryClient={queryClient}
                                />
                            ))}
                        </TableBody>
                    </Table>

                    <div ref={loaderRef} className="py-2 text-center text-sm text-muted-foreground">
                        {hasMore ? (
                            <span>Loading more patients...</span>
                        ) : filteredPatients.length > 0 ? (
                            <span className="opacity-50">All {filteredPatients.length} patients loaded</span>
                        ) : null}
                    </div>
                </DataWrapper>
            </div>
        </>
    );
}
