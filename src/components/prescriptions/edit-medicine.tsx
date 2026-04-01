import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGetAllMedicines } from "@/hooks/api";
import { useEffect, useMemo, useState } from "react";
import { useCreatePrescription, useUpdatePrescription } from "@/hooks/api/prescriptions";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
    type FormType,
    type Unit,
    DOSAGE_OPTIONS,
    FRACTIONS,
    QUANTITY_OPTIONS,
    MORNING_TIMES,
    AFTERNOON_TIMES,
    EVENING_TIMES,
    NIGHT_TIMES,
} from "./add-medicine";

// ── Types ─────────────────────────────────────────────────────────────────────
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

export type GroupedMedicine = {
    medicine_id: number;
    name: string;
    latestPrescriptionId: number;
    times: {
        EarlyMorning?: PrescriptionEntry;
        Breakfast?: PrescriptionEntry;
        Lunch?: PrescriptionEntry;
        Evening?: PrescriptionEntry;
        Dinner?: PrescriptionEntry;
    };
};

type EditMedicineProps = {
    isOpen: boolean;
    onClose: () => void;
    consultationId?: number | null;
    medicine: GroupedMedicine | null;
};

// ── EditMedicine ──────────────────────────────────────────────────────────────
export default function EditMedicine({ isOpen, onClose, consultationId, medicine }: EditMedicineProps) {
    const queryClient = useQueryClient();
    const { mutateAsync: createPrescription } = useCreatePrescription();
    const { mutateAsync: updatePrescription } = useUpdatePrescription();

    // Local loading state — single source of truth, no race conditions
    const [isSaving, setIsSaving] = useState(false);

    const { data: medicines } = useGetAllMedicines();
    const medicineOptions = useMemo(
        () => medicines?.map((m) => ({ label: m.name, value: m.medicine_id.toString() })) || [],
        [medicines]
    );

    // ── Card 1 state ──────────────────────────────────────────────────────────
    const [selectedMedicine, setSelectedMedicine] = useState<string | null>(null);
    const [dosage, setDosage] = useState<string>("");
    const [formType, setFormType] = useState<FormType | null>(null);
    const [unit, setUnit] = useState<Unit | null>(null);

    // ── Card 2 state ──────────────────────────────────────────────────────────
    const [morningTime, setMorningTime] = useState<string>("");
    const [afternoonTime, setAfternoonTime] = useState<string>("");
    const [eveningTime, setEveningTime] = useState<string>("");
    const [nightTime, setNightTime] = useState<string>("");

    // Global qty / fraction / beforeMeal
    const [quantity, setQuantity] = useState<string>("");
    const [fraction, setFraction] = useState<string>("1/3");
    const [beforeMeal, setBeforeMeal] = useState<boolean>(false);

    // ── Pre-fill when medicine changes ────────────────────────────────────────
    useEffect(() => {
        if (!medicine || !isOpen) return;

        setSelectedMedicine(medicine.medicine_id.toString());

        const firstEntry =
            medicine.times.Breakfast ??
            medicine.times.Lunch ??
            medicine.times.Evening ??
            medicine.times.Dinner ??
            medicine.times.EarlyMorning;

        if (firstEntry) {
            setDosage(firstEntry.dosage);
            setFormType((firstEntry.medicine_type as FormType) ?? "Tablet");
            setUnit((firstEntry.unit as Unit) ?? "mg");
            setQuantity(String(firstEntry.quantity));
            setFraction(firstEntry.fraction ?? "1/3");
            setBeforeMeal(firstEntry.before_meal === 1);
        }

        setMorningTime(medicine.times.Breakfast?.time_to_take ?? "");
        setAfternoonTime(medicine.times.Lunch?.time_to_take ?? "");
        setEveningTime(medicine.times.Evening?.time_to_take ?? "");
        setNightTime(medicine.times.Dinner?.time_to_take ?? "");
    }, [medicine, isOpen]);

    // ── Validation ────────────────────────────────────────────────────────────
    function validate() {
        if (!selectedMedicine) {
            toast.error("Please select a medicine");
            return false;
        }
        if (!dosage) {
            toast.error("Please select dosage");
            return false;
        }
        if (!formType) {
            toast.error("Please select a form/type");
            return false;
        }
        if (!unit) {
            toast.error("Please select a unit");
            return false;
        }
        const anySlot = morningTime || afternoonTime || eveningTime || nightTime;
        if (!anySlot) {
            toast.error("Please select at least one time slot");
            return false;
        }
        if (!quantity) {
            toast.error("Please select quantity");
            return false;
        }
        return true;
    }

    // ── Save ──────────────────────────────────────────────────────────────────
    async function handleSave() {
        if (!consultationId || !medicine || !selectedMedicine) return;
        if (!validate()) return;

        setIsSaving(true);

        const medicineChanged = Number(selectedMedicine) !== medicine.medicine_id;

        const slots = [
            { time: morningTime, mealType: "Breakfast", existing: medicine.times.Breakfast },
            { time: afternoonTime, mealType: "Lunch", existing: medicine.times.Lunch },
            { time: eveningTime, mealType: "Evening", existing: medicine.times.Evening },
            { time: nightTime, mealType: "Dinner", existing: medicine.times.Dinner },
        ];

        const activeSlots = slots.filter((s) => s.time);

        try {
            if (medicineChanged) {
                // New medicine selected — create all active slots in one batch call
                await createPrescription({
                    consultationId,
                    prescriptionDetails: activeSlots.map(({ time, mealType }) => ({
                        medicineId: Number(selectedMedicine),
                        dosage,
                        quantity: Number(quantity),
                        fraction,
                        timeToTake: time,
                        unit: unit!,
                        medicineType: formType!,
                        mealType,
                        beforeMeal,
                        numberOfDays: 30,
                    })),
                });
            } else {
                // Same medicine — sequential update/create to avoid race conditions
                for (const { time, mealType, existing } of activeSlots) {
                    if (existing) {
                        await updatePrescription({
                            prescriptionId: existing.prescription_id,
                            dosage,
                            timeToTake: time,
                            quantity: Number(quantity),
                            unit: unit!,
                            mealType,
                            medicineId: Number(selectedMedicine),
                            fraction,
                            numberOfDays: 30,
                            beforeMeal,
                            medicineType: formType!,
                        });
                    } else {
                        await createPrescription({
                            consultationId,
                            prescriptionDetails: [
                                {
                                    medicineId: Number(selectedMedicine),
                                    dosage,
                                    quantity: Number(quantity),
                                    fraction,
                                    timeToTake: time,
                                    unit: unit!,
                                    medicineType: formType!,
                                    mealType,
                                    beforeMeal,
                                    numberOfDays: 30,
                                },
                            ],
                        });
                    }
                }
            }

            // Close modal first — instant feedback to user
            onClose();
            toast.success("Prescription updated successfully");

            // Invalidate in background after modal is already closed
            queryClient.invalidateQueries({ queryKey: queryKeys.prescriptions.all });
        } catch {
            toast.error("Failed to update prescription");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Dialog
            open={isOpen}
            onOpenChange={(open) => {
                if (!open && !isSaving) onClose();
            }}
        >
            <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-xl font-semibold">Edit Medication</DialogTitle>
                    <DialogDescription>Update the medicine and dosage schedule.</DialogDescription>
                </DialogHeader>

                <ScrollArea className="flex-1 overflow-hidden">
                    <div className="p-6 space-y-4">
                        {/* ── Card 1: Medicine info ── */}
                        <div className="border border-gray-200 rounded-xl p-5">
                            <div className="flex items-start gap-6">
                                <div className="space-y-1.5 w-55 shrink-0">
                                    <Label>Medicine name</Label>
                                    <Select value={selectedMedicine || ""} onValueChange={setSelectedMedicine}>
                                        <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 bg-white text-sm">
                                            <SelectValue placeholder="Select medicine" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {medicineOptions.map((opt) => (
                                                <SelectItem key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5 w-45 shrink-0">
                                    <Label>Dosage</Label>
                                    <Select value={dosage} onValueChange={setDosage}>
                                        <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 bg-white text-sm">
                                            <SelectValue placeholder="Dosage" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {DOSAGE_OPTIONS.map((d) => (
                                                <SelectItem key={d} value={String(d)}>
                                                    {d}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label>Form/Type</Label>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex gap-2">
                                            {(["Tablet", "Capsule", "Syrup"] as FormType[]).map((f) => (
                                                <button
                                                    key={f}
                                                    type="button"
                                                    onClick={() => setFormType(f)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-full border",
                                                        formType === f
                                                            ? "bg-purple-600 text-white border-purple-600"
                                                            : "bg-white border-gray-300"
                                                    )}
                                                >
                                                    {f}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex gap-2">
                                            {(["Injection", "Drops"] as FormType[]).map((f) => (
                                                <button
                                                    key={f}
                                                    type="button"
                                                    onClick={() => setFormType(f)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-full border",
                                                        formType === f
                                                            ? "bg-purple-600 text-white border-purple-600"
                                                            : "bg-white border-gray-300"
                                                    )}
                                                >
                                                    {f}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <Label>Unit</Label>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex gap-2">
                                            {(["mg", "ml", "mcg", "g"] as Unit[]).map((u) => (
                                                <button
                                                    key={u}
                                                    type="button"
                                                    onClick={() => setUnit(u)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-full border",
                                                        unit === u
                                                            ? "bg-purple-600 text-white border-purple-600"
                                                            : "bg-white border-gray-300"
                                                    )}
                                                >
                                                    {u}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setUnit("IU")}
                                                className={cn(
                                                    "h-9 px-4 rounded-full border",
                                                    unit === "IU"
                                                        ? "bg-purple-600 text-white border-purple-600"
                                                        : "bg-white border-gray-300"
                                                )}
                                            >
                                                IU
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Card 2: Dosage schedule ── */}
                        <div className="border border-gray-200 rounded-xl p-5 space-y-5">
                            <div>
                                <p className="text-base font-semibold text-gray-900">Dosage Schedule</p>
                                <p className="text-sm text-gray-500">Add a new medication to the prescription</p>
                            </div>

                            <div className="grid grid-cols-4 gap-6">
                                {[
                                    {
                                        label: "Morning",
                                        value: morningTime,
                                        onChange: setMorningTime,
                                        times: MORNING_TIMES,
                                    },
                                    {
                                        label: "Afternoon",
                                        value: afternoonTime,
                                        onChange: setAfternoonTime,
                                        times: AFTERNOON_TIMES,
                                    },
                                    {
                                        label: "Evening",
                                        value: eveningTime,
                                        onChange: setEveningTime,
                                        times: EVENING_TIMES,
                                    },
                                    { label: "Night", value: nightTime, onChange: setNightTime, times: NIGHT_TIMES },
                                ].map((slot) => (
                                    <div key={slot.label} className="space-y-1.5">
                                        <Label className="text-sm font-medium text-gray-700">{slot.label}</Label>
                                        <Select value={slot.value} onValueChange={slot.onChange}>
                                            <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 bg-white text-sm">
                                                <SelectValue placeholder="-" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {slot.times.map((t) => (
                                                    <SelectItem key={t} value={t}>
                                                        {t}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-end gap-6">
                                <div className="space-y-1.5 w-65 shrink-0">
                                    <Label>Quantity</Label>
                                    <Select value={quantity} onValueChange={setQuantity}>
                                        <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 bg-white text-sm">
                                            <SelectValue placeholder="Quantity" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {QUANTITY_OPTIONS.map((q) => (
                                                <SelectItem key={q} value={String(q)}>
                                                    {q}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="w-65 shrink-0">
                                    <Select value={fraction} onValueChange={setFraction}>
                                        <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 bg-white text-sm">
                                            <SelectValue placeholder="Fraction" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {FRACTIONS.map((f) => (
                                                <SelectItem key={f} value={f}>
                                                    {f}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex items-center gap-2 pb-2">
                                    <Checkbox
                                        id="edit-beforeMeal"
                                        checked={beforeMeal}
                                        onCheckedChange={(checked) => setBeforeMeal(checked === true)}
                                    />
                                    <Label htmlFor="edit-beforeMeal">Before meal</Label>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollArea>

                <div className="p-6 flex justify-end gap-3">
                    <Button variant="outline" onClick={onClose} disabled={isSaving}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
