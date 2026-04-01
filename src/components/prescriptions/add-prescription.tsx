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

const MEDICINE_TYPE_STYLES: Record<string, string> = {
    Tablet: "border-blue-400   text-blue-700   bg-blue-50",
    Capsule: "border-violet-400 text-violet-700 bg-violet-50",
    Syrup: "border-cyan-400   text-cyan-700   bg-cyan-50",
    Injection: "border-rose-400   text-rose-700   bg-rose-50",
    Drops: "border-teal-400   text-teal-700   bg-teal-50",
};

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

const SLOT_CONFIG: { key: keyof GroupedMedicine["times"]; label: string; mealType: string }[] = [
    { key: "EarlyMorning", label: "Early Morning", mealType: "earlymorning" },
    { key: "Breakfast", label: "Morning", mealType: "breakfast" },
    { key: "Lunch", label: "Afternoon", mealType: "lunch" },
    { key: "Evening", label: "Evening", mealType: "evening" },
    { key: "Dinner", label: "Night", mealType: "dinner" },
];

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
        if (addedMedicineId) {
            setPriorityMedicineId(addedMedicineId);
        }
        setIsAddMedicineOpen(false);
    };

    function buildTrackingLookup(): Map<string, MedicineStatus> {
        const lookup = new Map<string, MedicineStatus>();
        if (!medicationTrackingData?.tracking) return lookup;

        medicationTrackingData.tracking.forEach((entry) => {
            const key = `${entry.medicine_name}_${entry.meal_type?.toLowerCase()}`;
            const normalized = entry.status
                ? ((entry.status.charAt(0).toUpperCase() + entry.status.slice(1).toLowerCase()) as MedicineStatus)
                : null;
            if (normalized) lookup.set(key, normalized);
        });

        return lookup;
    }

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

    const trackingLookup = buildTrackingLookup();
    const groupedPrescriptions = getGroupedPrescriptions(data?.prescriptions || []);
    const medicineToEdit =
        editingMedicineId !== null
            ? (groupedPrescriptions.find((m) => m.medicine_id === editingMedicineId) ?? null)
            : null;

    return (
        <>
            <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                    <DialogHeader className="p-6 pb-0">
                        <DialogTitle className="flex items-center gap-4">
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

                    <div className="flex-1 grid grid-rows-[auto_1fr] overflow-auto pl-6 pr-2">
                        <div className="flex items-center justify-between pb-2 pr-4">
                            <div className="text-lg font-semibold">Prescriptions</div>
                            {isLatest && (
                                <Button onClick={() => setIsAddMedicineOpen(true)}>
                                    <Plus />
                                    Add Medicine
                                </Button>
                            )}
                        </div>

                        <ScrollArea className="overflow-hidden pr-4">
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

                                    const isInTracking =
                                        medicationTrackingData?.tracking?.some(
                                            (t) => t.medicine_name === details.name
                                        ) ?? false;

                                    return (
                                        <div key={details.medicine_id} className="bg-muted/30 border p-4 rounded-lg">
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
                                                className="mt-3 grid gap-x-4"
                                                style={{
                                                    gridTemplateColumns: `repeat(${presentSlots.length}, minmax(0, 1fr))`,
                                                }}
                                            >
                                                {presentSlots.map(({ key, label, mealType }) => {
                                                    const entry = details.times[key];
                                                    if (!entry) return null;

                                                    const fraction =
                                                        entry.fraction && entry.fraction !== "1"
                                                            ? entry.fraction
                                                            : null;

                                                    const trackingKey = `${details.name}_${mealType}`;
                                                    const trackingStatus = trackingLookup.get(trackingKey);

                                                    const status: MedicineStatus | null = !isInTracking
                                                        ? "Pending"
                                                        : (trackingStatus ?? null);

                                                    return (
                                                        <div
                                                            key={key}
                                                            className="border p-4 rounded-lg bg-background flex flex-col gap-1.5"
                                                        >
                                                            {/* Time label */}
                                                            <div className="text-sm font-medium bg-secondary p-2 rounded-lg text-center">
                                                                {label}
                                                            </div>
                                                            {/* Status badge — time ke neeche, left aligned, prescriptions.tsx style */}
                                                            <div className="flex justify-start">
                                                                <PrescriptionStatus status={status} />
                                                            </div>
                                                            {/* Dosage details */}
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
