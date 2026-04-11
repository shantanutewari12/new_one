import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGetAllMedicines } from "@/hooks/api";
import { useMemo, useState } from "react";
import { useCreatePrescription } from "@/hooks/api/prescriptions";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export type FormType = "Tablet" | "Capsule" | "Syrup" | "Injection" | "Drops" | "Liquid";
export type Unit = "mg" | "ml" | "mcg" | "g" | "IU";

export const DOSAGE_OPTIONS = [50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 1000];
export const FRACTIONS = ["1/4", "1/3", "1/2", "3/4", "1", "1.5", "2", "2/3"];
export const QUANTITY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const MORNING_TIMES = ["6:00AM", "7:00AM", "8:00AM", "9:00AM", "10:00AM", "11:00AM"];
export const AFTERNOON_TIMES = ["12:00PM", "1:00PM", "2:00PM", "3:00PM"];
export const EVENING_TIMES = ["4:00PM", "5:00PM", "6:00PM", "7:00PM"];
export const NIGHT_TIMES = ["8:00PM", "9:00PM", "10:00PM", "11:00PM"];

type AddMedicineProps = {
    isOpen: boolean;
    onClose(open: boolean, addedMedicineId?: number): void;
    consultationId?: number | null;
};

export default function AddMedicine({ isOpen, onClose, consultationId }: AddMedicineProps) {
    const [selectedMedicine, setSelectedMedicine] = useState<string | null>(null);
    const [dosage, setDosage] = useState<string>("");
    const [formType, setFormType] = useState<FormType | null>(null);
    const [unit, setUnit] = useState<Unit | null>(null);

    const [morningTime, setMorningTime] = useState<string>("");
    const [afternoonTime, setAfternoonTime] = useState<string>("");
    const [eveningTime, setEveningTime] = useState<string>("");
    const [nightTime, setNightTime] = useState<string>("");

    const [quantity, setQuantity] = useState<string>("");
    const [fraction, setFraction] = useState<string>("1/3");
    const [beforeMeal, setBeforeMeal] = useState<boolean>(false);

    const { data: medicines } = useGetAllMedicines();
    const medicineOptions = useMemo(
        () => medicines?.map((m) => ({ label: m.name, value: m.medicine_id.toString() })) || [],
        [medicines]
    );
    const { mutate: createPrescription, isPending } = useCreatePrescription();

    const handleReset = () => {
        setSelectedMedicine(null);
        setDosage("");
        setFormType(null);
        setUnit(null);
        setMorningTime("");
        setAfternoonTime("");
        setEveningTime("");
        setNightTime("");
        setQuantity("");
        setFraction("1/3");
        setBeforeMeal(false);
    };

    const handleClose = (addedMedicineId?: number) => {
        handleReset();
        onClose(false, addedMedicineId);
    };

    const handleMedicineSelect = (value: string) => {
        setSelectedMedicine(value);
        const selected = medicines?.find((m) => m.medicine_id.toString() === value);
        if (selected) {
            setFormType(selected.type ? (selected.type.trim() as FormType) : null);
            setUnit(selected.unit ? (selected.unit.trim() as Unit) : null);
        }
    };

    function handleAddMedicine() {
        if (!consultationId) {
            toast.error("Consultation ID is required");
            return;
        }
        if (!selectedMedicine) {
            toast.error("Please select a medicine");
            return;
        }
        if (!dosage) {
            toast.error("Please select dosage");
            return;
        }
        if (!formType) {
            toast.error("Please select a form/type");
            return;
        }
        if (!unit) {
            toast.error("Please select a unit");
            return;
        }

        const slots = [
            { time: morningTime, mealType: "Breakfast" },
            { time: afternoonTime, mealType: "Lunch" },
            { time: eveningTime, mealType: "Evening" },
            { time: nightTime, mealType: "Dinner" },
        ].filter((s) => s.time);

        if (slots.length === 0) {
            toast.error("Please select at least one time slot");
            return;
        }
        if (!quantity) {
            toast.error("Please select quantity");
            return;
        }

        createPrescription(
            {
                consultationId,
                prescriptionDetails: slots.map((slot) => ({
                    medicineId: Number(selectedMedicine),
                    dosage,
                    quantity: Number(quantity),
                    fraction,
                    timeToTake: slot.time,
                    unit: unit!,
                    medicineType: formType!,
                    mealType: slot.mealType,
                    beforeMeal,
                    numberOfDays: 30,
                })),
            },
            {
                onSuccess: () => {
                    toast.success("Medicine added successfully");
                    handleClose(Number(selectedMedicine));
                },
                onError: () => toast.error("Failed to add medicine"),
            }
        );
    }

    return (
        <Dialog
            open={isOpen}
            onOpenChange={(open) => {
                if (!open) handleClose();
            }}
        >
            <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-xl font-semibold">Add Medication</DialogTitle>
                    <DialogDescription>Add a new medication to the prescription</DialogDescription>
                </DialogHeader>

                <ScrollArea className="flex-1 overflow-hidden">
                    <div className="p-4 sm:p-6 space-y-4">
                        {/* ── Card 1: Medicine info ── */}
                        <div className="border border-gray-200 rounded-xl p-4 sm:p-5">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                                <div className="space-y-1.5 w-full sm:w-55 sm:shrink-0">
                                    <Label>Medicine name</Label>
                                    <Select value={selectedMedicine || ""} onValueChange={handleMedicineSelect}>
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

                                <div className="space-y-1.5 w-full sm:w-45 sm:shrink-0">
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

                                {/* Form/Type */}
                                <div className="space-y-1.5">
                                    <Label>Form/Type</Label>
                                    <div className="flex flex-col gap-2">
                                        {/* mobile: wrap, desktop: exactly 3 per row as before */}
                                        <div className="flex flex-wrap sm:flex-nowrap gap-2">
                                            {(["Tablet", "Capsule", "Syrup"] as FormType[]).map((f) => (
                                                <button
                                                    key={f}
                                                    type="button"
                                                    disabled={!!selectedMedicine}
                                                    onClick={() => setFormType(f)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-full border transition-colors",
                                                        formType === f
                                                            ? "bg-purple-600 text-white border-purple-600"
                                                            : selectedMedicine
                                                              ? "bg-white border-gray-300 text-gray-400 opacity-50"
                                                              : "bg-white border-gray-300 hover:border-gray-400"
                                                    )}
                                                >
                                                    {f}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex flex-wrap sm:flex-nowrap gap-2">
                                            {(["Injection", "Drops", "Liquid"] as FormType[]).map((f) => (
                                                <button
                                                    key={f}
                                                    type="button"
                                                    disabled={!!selectedMedicine}
                                                    onClick={() => setFormType(f)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-full border transition-colors",
                                                        formType === f
                                                            ? "bg-purple-600 text-white border-purple-600"
                                                            : selectedMedicine
                                                              ? "bg-white border-gray-300 text-gray-400 opacity-50"
                                                              : "bg-white border-gray-300 hover:border-gray-400"
                                                    )}
                                                >
                                                    {f}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Unit */}
                                <div className="space-y-1.5">
                                    <Label>Unit</Label>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex flex-wrap sm:flex-nowrap gap-2">
                                            {(["mg", "ml", "mcg", "g"] as Unit[]).map((u) => (
                                                <button
                                                    key={u}
                                                    type="button"
                                                    disabled={!!selectedMedicine}
                                                    onClick={() => setUnit(u)}
                                                    className={cn(
                                                        "h-9 px-4 rounded-full border transition-colors",
                                                        unit === u
                                                            ? "bg-purple-600 text-white border-purple-600"
                                                            : selectedMedicine
                                                              ? "bg-white border-gray-300 text-gray-400 opacity-50"
                                                              : "bg-white border-gray-300 hover:border-gray-400"
                                                    )}
                                                >
                                                    {u}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex flex-wrap sm:flex-nowrap gap-2">
                                            <button
                                                type="button"
                                                disabled={!!selectedMedicine}
                                                onClick={() => setUnit("IU")}
                                                className={cn(
                                                    "h-9 px-4 rounded-full border transition-colors",
                                                    unit === "IU"
                                                        ? "bg-purple-600 text-white border-purple-600"
                                                        : selectedMedicine
                                                          ? "bg-white border-gray-300 text-gray-400 opacity-50"
                                                          : "bg-white border-gray-300 hover:border-gray-400"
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
                        <div className="border border-gray-200 rounded-xl p-4 sm:p-5 space-y-5">
                            <div>
                                <p className="text-base font-semibold text-gray-900">Dosage Schedule</p>
                                <p className="text-sm text-gray-500">Add a new medication to the prescription</p>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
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

                            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
                                <div className="space-y-1.5 w-full sm:w-65 sm:shrink-0">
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

                                <div className="w-full sm:w-65 sm:shrink-0">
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
                                        id="beforeMeal"
                                        checked={beforeMeal}
                                        onCheckedChange={(checked) => setBeforeMeal(checked === true)}
                                    />
                                    <Label htmlFor="beforeMeal">Before meal</Label>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollArea>

                <div className="p-6 flex justify-end gap-3">
                    <Button variant="outline" onClick={() => handleClose()}>
                        cancel
                    </Button>
                    <Button onClick={handleAddMedicine} disabled={isPending}>
                        {isPending ? "Adding..." : "Add Medication"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
