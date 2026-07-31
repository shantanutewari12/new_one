"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import DataWrapper from "@/components/data-wrapper";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { useGetConsultationsByDoctorId } from "@/hooks/api";
import { cn } from "@/lib/utils";
import { RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";
import { api } from "@/server";
import { formatDate, formatTime } from "@/lib/date-utils";

const PAGE_SIZE = 20;

interface ConsultationRowProps {
    details: NonNullable<ReturnType<typeof useGetConsultationsByDoctorId>["data"]>[number];
    router: ReturnType<typeof useRouter>;
    queryClient: ReturnType<typeof useQueryClient>;
}

function ConsultationRow({ details, router, queryClient }: ConsultationRowProps) {
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleMouseEnter = () => {
        timeoutRef.current = setTimeout(() => {
            queryClient.prefetchQuery({
                queryKey: queryKeys.consultations.byId(details.id),
                queryFn: () => api.consultations.getConsultationById(details.id),
            });
            queryClient.prefetchQuery({
                queryKey: queryKeys.events.byPatientId(details.patient_id),
                queryFn: () => api.events.getEventsByPatientId(details.patient_id),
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
            onClick={() => router.push(`/consultations/${details.id}`)}
            className="cursor-pointer group"
        >
            <TableCell>{details.patient_id}</TableCell>
            <TableCell>
                <span className="font-semibold text-primary group-hover:underline underline-offset-4">
                    {details.full_name}
                </span>
            </TableCell>
            <TableCell>{formatDate(details.Date)}</TableCell>
            <TableCell>{formatTime(details.Time)}</TableCell>
            <TableCell>{details.condition_description}</TableCell>
        </TableRow>
    );
}

export default function Data({ doctorId }: { doctorId: number }) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data: consultations, isLoading, isError, refetch, isRefetching } = useGetConsultationsByDoctorId(doctorId);
    const [searchValue, setSearchValue] = useState("");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const loaderRef = useRef<HTMLDivElement>(null);

    const filteredConsultations = [...(consultations || [])]
        .reverse()
        .filter(
            (consultation) =>
                consultation.full_name.toLowerCase().includes(searchValue.toLowerCase()) ||
                consultation.patient_id.toString().includes(searchValue)
        );

    const visibleConsultations = filteredConsultations.slice(0, visibleCount);
    const hasMore = visibleCount < filteredConsultations.length;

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
                <DataWrapper
                    isError={isError}
                    data={consultations}
                    isLoading={isLoading}
                    noDataText="Consultation is not created yet"
                    errorText="Consultation is not created yet"
                >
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
                            {visibleConsultations.map((details) => (
                                <ConsultationRow
                                    key={details.id}
                                    details={details}
                                    router={router}
                                    queryClient={queryClient}
                                />
                            ))}
                        </TableBody>
                    </Table>

                    <div ref={loaderRef} className="py-2 text-center text-sm text-muted-foreground">
                        {hasMore ? (
                            <span>Loading more consultations...</span>
                        ) : filteredConsultations.length > 0 ? (
                            <span className="opacity-50">All {filteredConsultations.length} consultations loaded</span>
                        ) : null}
                    </div>
                </DataWrapper>
            </div>
        </>
    );
}
