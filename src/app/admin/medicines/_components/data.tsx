"use client";

import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { RefreshCcw, Package, Hash, Calendar, Clock, DollarSign, Building2 } from "lucide-react";
import { useState } from "react";
import CreateMedicine from "./create-medicine";
import { cn } from "@/lib/utils";
import DataWrapper from "@/components/data-wrapper";
import { useGetAllMedicines } from "@/hooks/api";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";
import { ApiResponse } from "@/server/types";

type MedicineDetails = ApiResponse["medicines"]["getAll"][number];

const DetailItem = ({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ElementType;
    label: string;
    value: string | number | null | undefined;
}) => (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-muted/40 border border-border/50">
        <div className="mt-0.5 p-1.5 rounded-lg bg-primary/10">
            <Icon className="h-3.5 w-3.5 text-primary" />
        </div>
        <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
            <span className="text-sm font-semibold text-foreground mt-0.5 truncate">{value ?? "—"}</span>
        </div>
    </div>
);

export default function Data() {
    const [searchValue, setSearchValue] = useState("");
    const [selectedMedicine, setSelectedMedicine] = useState<MedicineDetails | null>(null);
    const queryClient = useQueryClient();
    const { data, isLoading, isError, isRefetching } = useGetAllMedicines();

    const medicines = data ?? [];

    const filteredMedicines = [
        // deduplicate by medicine_id — guards against backend sending duplicate rows
        ...new Map(medicines.map((m) => [m.medicine_id, m])).values(),
    ]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .filter((medicine) => medicine.name.toLowerCase().includes(searchValue.toLowerCase()));

    const handleRefresh = async () => {
        // invalidateQueries already triggers a refetch — calling refetch() too caused a double-fetch
        await queryClient.invalidateQueries({ queryKey: queryKeys.medicines.all });
    };

    return (
        <>
            <div className="flex justify-between items-center">
                <div className="flex-1">
                    <SearchFilter placeholder="Search by name" onChange={setSearchValue} value={searchValue} />
                </div>
                <div className="flex justify-end gap-3">
                    <Button disabled={isRefetching} variant="outline" onClick={handleRefresh}>
                        <RefreshCcw className={cn(isRefetching && "animate-spin")} />
                    </Button>
                    <CreateMedicine />
                </div>
            </div>

            <div className="mt-6">
                <DataWrapper isError={isError} data={filteredMedicines} isLoading={isLoading}>
                    <Table className="table-fixed w-full">
                        <colgroup>
                            <col className="w-[30%]" />
                            <col className="w-[20%]" />
                            <col className="w-[15%]" />
                            {/* added available_quantity column */}
                            <col className="w-[20%]" />
                            <col className="w-[15%]" />
                        </colgroup>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="truncate">Medicine Name</TableHead>
                                <TableHead className="truncate">Type</TableHead>
                                <TableHead className="truncate">Unit</TableHead>
                                {/* added available_quantity header */}
                                <TableHead className="truncate">Qty Available</TableHead>
                                <TableHead className="truncate">Image</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredMedicines.map((medicine) => (
                                <TableRow
                                    key={medicine.medicine_id}
                                    className="cursor-pointer hover:bg-muted/50"
                                    onClick={() => setSelectedMedicine(medicine)}
                                >
                                    <TableCell className="truncate max-w-0">
                                        <span className="font-semibold text-primary truncate block">
                                            {medicine.name}
                                        </span>
                                    </TableCell>
                                    <TableCell className="capitalize truncate max-w-0">{medicine.type}</TableCell>
                                    <TableCell className="uppercase truncate max-w-0">{medicine.unit ?? "—"}</TableCell>
                                    {/* added available_quantity cell */}
                                    <TableCell className="truncate max-w-0">
                                        {medicine.available_quantity ?? "—"}
                                    </TableCell>
                                    <TableCell>
                                        {medicine.Image ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={medicine.Image}
                                                alt={medicine.name}
                                                className="h-10 w-10 rounded-md object-cover border"
                                            />
                                        ) : (
                                            <span className="text-muted-foreground">—</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </DataWrapper>
            </div>

            {/* Medicine Detail Modal */}
            <Dialog
                open={!!selectedMedicine}
                onOpenChange={(open) => {
                    if (!open) setSelectedMedicine(null);
                }}
            >
                <DialogContent className="max-w-lg p-0 overflow-hidden gap-0 rounded-2xl">
                    <DialogTitle className="sr-only">{selectedMedicine?.name} - Medicine Details</DialogTitle>
                    <DialogDescription className="sr-only">
                        Detailed information about {selectedMedicine?.name}.
                    </DialogDescription>

                    {selectedMedicine && (
                        <>
                            <div className="relative h-56 w-full bg-muted">
                                {selectedMedicine.Image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={selectedMedicine.Image}
                                        alt={selectedMedicine.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-full w-full flex flex-col items-center justify-center gap-2 bg-muted">
                                        <Package className="h-12 w-12 text-muted-foreground/40" />
                                        <span className="text-sm text-muted-foreground">No image available</span>
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium mb-1.5 capitalize">
                                        {selectedMedicine.type}
                                    </span>
                                    <h2 className="text-xl font-bold text-white leading-tight">
                                        {selectedMedicine.name}
                                    </h2>
                                </div>
                            </div>

                            {/* Details Section */}
                            <div className="p-5 flex flex-col gap-4">
                                {selectedMedicine.description && (
                                    <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                                        <p className="text-[11px] font-medium text-primary uppercase tracking-wider mb-1">
                                            Description
                                        </p>
                                        <p className="text-sm text-foreground leading-relaxed">
                                            {selectedMedicine.description}
                                        </p>
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-2.5">
                                    <DetailItem icon={Hash} label="Unit" value={selectedMedicine.unit} />
                                    <DetailItem
                                        icon={Package}
                                        label="Medicine ID"
                                        value={`#${selectedMedicine.medicine_id}`}
                                    />
                                    {/* added price: convert string to number for display */}
                                    <DetailItem
                                        icon={DollarSign}
                                        label="Price"
                                        value={
                                            selectedMedicine.price != null
                                                ? `₹${parseFloat(selectedMedicine.price).toFixed(2)}`
                                                : null
                                        }
                                    />
                                    {/* added manufacturer */}
                                    <DetailItem
                                        icon={Building2}
                                        label="Manufacturer"
                                        value={selectedMedicine.manufacturer}
                                    />
                                    <DetailItem
                                        icon={Calendar}
                                        label="Created At"
                                        value={new Date(selectedMedicine.created_at).toLocaleDateString("en-IN", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    />
                                    <DetailItem
                                        icon={Clock}
                                        label="Last Updated"
                                        value={new Date(selectedMedicine.updated_at).toLocaleDateString("en-IN", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
