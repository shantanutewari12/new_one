import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar, Clock, Plus, Pencil, CircleCheckBig, CircleX, Circle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import AddMedicine from "./add-medicine";
import EditMedicine, { type GroupedMedicine } from "./edit-medicine";
import { useGetPrescriptionsByConsultationId } from "@/hooks/api/prescriptions";
import { useGetMedicationTrackingByPatientId } from "@/hooks/api";
import { formatDate, formatTime } from "@/lib/date-utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type AddPrescriptionProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
    consultationId?: number | null;
    isLatest?: boolean;
};

type PrescriptionEntry = {
    prescription_id: number;
    dosage: string;
    time_to_take: string;
    quantity: number;
    unit: string;
    meal_type: string;
    medicine_id: number;
    medicine_name: string;
    fraction?: string;
    before_meal?: number;
    medicine_type?: string;
};

type MedicineStatus = "Taken" | "Missed" | "Pending";

type TrackingEntry = {
    medicine_name: string;
    meal_type: string;
    status: string;
};

type DateGroup = {
    date: string;
    entries: TrackingEntry[];
};

const MEDICINE_TYPE_STYLES: Record<string, string> = {
    Tablet: "border-blue-400   text-blue-700   bg-blue-50",
    Capsule: "border-violet-400 text-violet-700 bg-violet-50",
    Syrup: "border-cyan-400   text-cyan-700   bg-cyan-50",
    Injection: "border-rose-400   text-rose-700   bg-rose-50",
    Drops: "border-teal-400   text-teal-700   bg-teal-50",
};

const SLOT_CONFIG: { key: keyof GroupedMedicine["times"]; label: string; mealType: string }[] = [
    { key: "EarlyMorning", label: "Early Morning", mealType: "earlymorning" },
    { key: "Breakfast", label: "Morning", mealType: "breakfast" },
    { key: "Lunch", label: "Afternoon", mealType: "lunch" },
    { key: "Evening", label: "Evening", mealType: "evening" },
    { key: "Dinner", label: "Night", mealType: "dinner" },
];

function MedicineTypeBadge({ type }: { type?: string }) {
    if (!type) return null;
    const style = MEDICINE_TYPE_STYLES[type] ?? "border-gray-300 text-gray-600 bg-gray-50";
    return (
        <Badge variant="outline" className={`text-xs font-normal ${style}`}>
            {type}
        </Badge>
    );
}

function PrescriptionStatus({ status }: { status: MedicineStatus | null }) {
    if (status === "Taken")
        return (
            <Badge
                variant="outline"
                className="py-1 w-20 gap-1 [&>svg]:size-3 bg-[#4cd964] dark:bg-[#4cd964]/70 text-white text-xs"
            >
                <CircleCheckBig /> Taken
            </Badge>
        );
    if (status === "Missed")
        return (
            <Badge
                variant="outline"
                className="py-1 w-20 gap-1 [&>svg]:size-3 bg-[#ff3b30] dark:bg-[#ff3b30]/70 text-white text-xs"
            >
                <CircleX /> Missed
            </Badge>
        );
    if (status === "Pending")
        return (
            <Badge
                variant="outline"
                className="py-1 w-20 gap-1 [&>svg]:size-3 bg-gray-100 dark:bg-gray-800 text-muted-foreground text-xs"
            >
                <Clock /> Pending
            </Badge>
        );
    return (
        <Badge
            variant="outline"
            className="py-1 w-20 gap-1 [&>svg]:size-3 bg-gray-100 dark:bg-gray-800 text-muted-foreground/20 text-xs"
        >
            <Circle /> No Data
        </Badge>
    );
}

export default function AddPrescription({ isOpen, onClose, consultationId, isLatest = false }: AddPrescriptionProps) {
    const { data, isLoading, isError } = useGetPrescriptionsByConsultationId(consultationId);
    const { data: medicationTrackingData } = useGetMedicationTrackingByPatientId(data?.consultation.patient_id);

    const [isAddMedicineOpen, setIsAddMedicineOpen] = useState(false);
    const [isEditMedicineOpen, setIsEditMedicineOpen] = useState(false);
    const [editingMedicineId, setEditingMedicineId] = useState<number | null>(null);
    const [priorityMedicineId, setPriorityMedicineId] = useState<number | null>(null);

    const handleClose = () => onClose(false);
    const handleOpenChange = (open: boolean) => {
        if (!open) handleClose();
    };

    const handleOpenEdit = (medicineId: number) => {
        setEditingMedicineId(medicineId);
        setIsEditMedicineOpen(true);
    };

    const handleCloseEdit = () => {
        setPriorityMedicineId(editingMedicineId);
        setIsEditMedicineOpen(false);
    };

    const handleCloseAddMedicine = (_open: boolean, addedMedicineId?: number) => {
        if (addedMedicineId) setPriorityMedicineId(addedMedicineId);
        setIsAddMedicineOpen(false);
    };

    function getGroupedPrescriptions(prescriptions: PrescriptionEntry[]): GroupedMedicine[] {
        const sorted = [...prescriptions].sort((a, b) => b.prescription_id - a.prescription_id);
        const medicineMap = new Map<number, GroupedMedicine>();

        for (const prescription of sorted) {
            const { medicine_id, medicine_name, meal_type } = prescription;
            if (!medicineMap.has(medicine_id)) {
                medicineMap.set(medicine_id, {
                    name: medicine_name,
                    medicine_id,
                    latestPrescriptionId: prescription.prescription_id,
                    times: {},
                });
            }
            const medicine = medicineMap.get(medicine_id)!;
            medicine.latestPrescriptionId = Math.max(medicine.latestPrescriptionId, prescription.prescription_id);
            medicine.times[meal_type as keyof typeof medicine.times] = prescription;
        }

        return Array.from(medicineMap.values()).sort((a, b) => {
            if (priorityMedicineId !== null) {
                if (a.medicine_id === priorityMedicineId) return -1;
                if (b.medicine_id === priorityMedicineId) return 1;
            }
            return b.latestPrescriptionId - a.latestPrescriptionId;
        });
    }

    function getTrackingByDate(): DateGroup[] {
        if (!medicationTrackingData?.tracking) return [];

        const dateMap = new Map<string, TrackingEntry[]>();

        for (const entry of medicationTrackingData.tracking) {
            const date = entry.medication_date?.split("T")[0] ?? "Unknown";
            if (!dateMap.has(date)) dateMap.set(date, []);
            dateMap.get(date)!.push({
                medicine_name: entry.medicine_name,
                meal_type: entry.meal_type,
                status: entry.status,
            });
        }

        return Array.from(dateMap.entries())
            .sort(([a], [b]) => b.localeCompare(a))
            .map(([date, entries]) => ({ date, entries }));
    }

    function getStatusForSlot(entries: TrackingEntry[], medicineName: string, mealType: string): MedicineStatus | null {
        const match = entries.find(
            (e) => e.medicine_name === medicineName && e.meal_type.toLowerCase() === mealType.toLowerCase()
        );
        if (!match) return null;
        const s = match.status;
        return (s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()) as MedicineStatus;
    }

    const groupedPrescriptions = getGroupedPrescriptions(data?.prescriptions || []);
    const trackingByDate = getTrackingByDate();
    const medicineNames = groupedPrescriptions.map((m) => m.name);

    const medicineToEdit =
        editingMedicineId !== null
            ? (groupedPrescriptions.find((m) => m.medicine_id === editingMedicineId) ?? null)
            : null;

    return (
        <>
            <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                    <DialogHeader className="p-4 sm:p-6 pb-0">
                        <DialogTitle className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                            <span>Appointment #{consultationId}</span>
                            {!!data && (
                                <div className="flex items-center gap-3 font-normal text-sm">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="size-4 text-muted-foreground/75" />
                                        <span className="text-foreground">
                                            {formatDate(data?.consultation?.date_time)}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="size-4 text-muted-foreground/75" />
                                        <span className="text-foreground">
                                            {formatTime(data?.consultation?.date_time)}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </DialogTitle>
                        <DialogDescription>
                            {isLoading
                                ? "Loading..."
                                : isError
                                  ? "Error"
                                  : (data?.consultation?.condition_description ?? "")}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex-1 grid grid-rows-[auto_1fr] overflow-auto pl-4 pr-2 sm:pl-6">
                        <div className="flex items-center justify-between pb-2 pr-2 sm:pr-4">
                            <div className="text-lg font-semibold">Prescriptions</div>
                            {isLatest && (
                                <Button size="sm" onClick={() => setIsAddMedicineOpen(true)}>
                                    <Plus />
                                    <span className="hidden sm:inline">Add Medicine</span>
                                    <span className="sm:hidden">Add</span>
                                </Button>
                            )}
                        </div>

                        <ScrollArea className="overflow-hidden pr-2 sm:pr-4">
                            <div className="pt-2 pb-10 flex flex-col gap-4">
                                {groupedPrescriptions.map((details) => {
                                    const firstEntry =
                                        details.times.Breakfast ??
                                        details.times.Lunch ??
                                        details.times.Evening ??
                                        details.times.Dinner ??
                                        details.times.EarlyMorning;

                                    const unit = firstEntry?.unit ?? "";
                                    const presentSlots = SLOT_CONFIG.filter(({ key }) => !!details.times[key]);

                                    return (
                                        <div
                                            key={details.medicine_id}
                                            className="bg-muted/30 border p-3 sm:p-4 rounded-lg"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold text-base">{details.name}</span>
                                                    <MedicineTypeBadge type={firstEntry?.medicine_type} />
                                                </div>
                                                {isLatest && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleOpenEdit(details.medicine_id)}
                                                    >
                                                        <Pencil className="size-3 mr-1" />
                                                        Edit
                                                    </Button>
                                                )}
                                            </div>

                                            <div
                                                className="mt-3 grid gap-x-2 sm:gap-x-4"
                                                style={{
                                                    gridTemplateColumns: `repeat(${presentSlots.length}, minmax(0, 1fr))`,
                                                }}
                                            >
                                                {presentSlots.map(({ key, label }) => {
                                                    const entry = details.times[key];
                                                    if (!entry) return null;

                                                    const fraction =
                                                        entry.fraction && entry.fraction !== "1"
                                                            ? entry.fraction
                                                            : null;

                                                    return (
                                                        <div
                                                            key={key}
                                                            className="border p-2 sm:p-4 rounded-lg bg-background flex flex-col gap-1.5"
                                                        >
                                                            <div className="text-xs sm:text-sm font-medium bg-secondary p-1.5 sm:p-2 rounded-lg text-center">
                                                                {label}
                                                            </div>
                                                            <Badge variant="outline" className="justify-center text-xs">
                                                                <span className="text-muted-foreground mr-1">Qty:</span>
                                                                {entry.quantity}
                                                                {fraction && (
                                                                    <span className="ml-1 text-muted-foreground">
                                                                        ({fraction})
                                                                    </span>
                                                                )}
                                                            </Badge>
                                                            <Badge variant="outline" className="justify-center text-xs">
                                                                <span className="text-muted-foreground mr-1">
                                                                    Dose:
                                                                </span>
                                                                {entry.dosage} {unit}
                                                            </Badge>
                                                            {entry.time_to_take &&
                                                                entry.time_to_take !== "Before Meal" &&
                                                                entry.time_to_take !== "After Meal" && (
                                                                    <Badge
                                                                        variant="outline"
                                                                        className="justify-center text-xs"
                                                                    >
                                                                        {entry.time_to_take}
                                                                    </Badge>
                                                                )}
                                                            {entry.before_meal === 1 && (
                                                                <Badge
                                                                    variant="outline"
                                                                    className="justify-center text-xs border-amber-400 text-amber-700 bg-amber-50"
                                                                >
                                                                    Before Meal
                                                                </Badge>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}

                                {trackingByDate.length > 0 && (
                                    <div className="mt-2">
                                        <div className="text-lg font-semibold mb-3">Tracking History</div>
                                        <Accordion type="multiple" className="w-full flex flex-col gap-3">
                                            {trackingByDate.map(({ date, entries }) => {
                                                const summarySlots = SLOT_CONFIG.filter(({ mealType }) =>
                                                    entries.some(
                                                        (e) => e.meal_type.toLowerCase() === mealType.toLowerCase()
                                                    )
                                                );

                                                return (
                                                    <AccordionItem
                                                        key={date}
                                                        value={date}
                                                        className="rounded-lg border bg-background px-3 sm:px-4 py-1"
                                                    >
                                                        <AccordionTrigger className="py-2 leading-6 hover:no-underline group">
                                                            <div className="flex-1 flex items-center justify-between gap-2 sm:gap-6 h-9">
                                                                <div className="flex items-center gap-2 text-sm shrink-0">
                                                                    <Calendar className="size-4 text-muted-foreground/75" />
                                                                    {new Date(date).toLocaleDateString("en-IN", {
                                                                        day: "2-digit",
                                                                        month: "short",
                                                                        year: "numeric",
                                                                    })}
                                                                </div>

                                                                <div className="flex-1 flex items-center justify-end transition-all ease-in-out duration-200 group-data-[state=open]:opacity-0 group-data-[state=open]:pointer-events-none group-data-[state=open]:translate-y-6 overflow-x-auto">
                                                                    {summarySlots.map(({ mealType }) => {
                                                                        const slotEntries = entries.filter(
                                                                            (e) =>
                                                                                e.meal_type.toLowerCase() ===
                                                                                mealType.toLowerCase()
                                                                        );
                                                                        const hasMissed = slotEntries.some(
                                                                            (e) => e.status.toLowerCase() === "missed"
                                                                        );
                                                                        const allTaken = slotEntries.every(
                                                                            (e) => e.status.toLowerCase() === "taken"
                                                                        );
                                                                        const aggStatus: MedicineStatus = hasMissed
                                                                            ? "Missed"
                                                                            : allTaken
                                                                              ? "Taken"
                                                                              : "Pending";

                                                                        return (
                                                                            <div
                                                                                key={mealType}
                                                                                className="w-24 sm:w-44 pl-2 sm:pl-3.5 shrink-0"
                                                                            >
                                                                                <PrescriptionStatus
                                                                                    status={aggStatus}
                                                                                />
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        </AccordionTrigger>

                                                        <AccordionContent className="py-2 pr-2">
                                                            <div className="overflow-x-auto">
                                                                <Table containerClassName="border-0">
                                                                    <TableHeader>
                                                                        <TableRow>
                                                                            <TableHead>Medicine</TableHead>
                                                                            {summarySlots.map(({ key, label }) => (
                                                                                <TableHead
                                                                                    key={key}
                                                                                    className="w-24 sm:w-44"
                                                                                >
                                                                                    {label}
                                                                                </TableHead>
                                                                            ))}
                                                                        </TableRow>
                                                                    </TableHeader>
                                                                    <TableBody>
                                                                        {medicineNames.map((name) => {
                                                                            const hasAnySlot = summarySlots.some(
                                                                                ({ mealType }) =>
                                                                                    entries.some(
                                                                                        (e) =>
                                                                                            e.medicine_name === name &&
                                                                                            e.meal_type.toLowerCase() ===
                                                                                                mealType.toLowerCase()
                                                                                    )
                                                                            );
                                                                            if (!hasAnySlot) return null;

                                                                            return (
                                                                                <TableRow key={name}>
                                                                                    <TableCell className="font-medium">
                                                                                        {name}
                                                                                    </TableCell>
                                                                                    {summarySlots.map(
                                                                                        ({ mealType, key }) => (
                                                                                            <TableCell
                                                                                                key={key}
                                                                                                className="w-24 sm:w-44 py-2.5"
                                                                                            >
                                                                                                <PrescriptionStatus
                                                                                                    status={getStatusForSlot(
                                                                                                        entries,
                                                                                                        name,
                                                                                                        mealType
                                                                                                    )}
                                                                                                />
                                                                                            </TableCell>
                                                                                        )
                                                                                    )}
                                                                                </TableRow>
                                                                            );
                                                                        })}
                                                                    </TableBody>
                                                                </Table>
                                                            </div>
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                );
                                            })}
                                        </Accordion>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </div>
                </DialogContent>
            </Dialog>

            <AddMedicine isOpen={isAddMedicineOpen} onClose={handleCloseAddMedicine} consultationId={consultationId} />
            <EditMedicine
                isOpen={isEditMedicineOpen}
                onClose={handleCloseEdit}
                consultationId={consultationId}
                medicine={medicineToEdit}
            />
        </>
    );
}
