import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useEffect, useState, useMemo } from "react";
import { toast } from "sonner";
import { useCreatePrescription, useUpdatePrescription } from "@/hooks/api/prescriptions";
import { useGetAllMedicines } from "@/hooks/api";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/react-query/query-keys";

type MedicineDetails = {
    dosage: string;
    quantity: number | undefined;
    timeToTake: string;
};

const defaultMedicineDetails: MedicineDetails = {
    dosage: "",
    quantity: undefined,
    timeToTake: "",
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
};

type GroupedMedicine = {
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

export default function EditMedicine({ isOpen, onClose, consultationId, medicine }: EditMedicineProps) {
    const queryClient = useQueryClient();
    const { mutateAsync: createPrescription, isPending: isCreating } = useCreatePrescription();
    const { mutateAsync: updatePrescription, isPending: isUpdating } = useUpdatePrescription();
    const isPending = isCreating || isUpdating;

    const { data: medicines } = useGetAllMedicines();
    const medicineOptions = useMemo(
        () => medicines?.map((m) => ({ label: m.name, value: m.medicine_id.toString() })) || [],
        [medicines]
    );

    const [selectedMedicine, setSelectedMedicine] = useState<string | null>(null);
    const [selectedTimes, setSelectedTimes] = useState({
        earlyMorning: false,
        morning: false,
        afternoon: false,
        evening: false,
        night: false,
    });
    const [earlyMorningDetails, setEarlyMorningDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [morningDetails, setMorningDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [afternoonDetails, setAfternoonDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [eveningDetails, setEveningDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [nightDetails, setNightDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });

    useEffect(() => {
        if (!medicine || !isOpen) return;

        setSelectedMedicine(medicine.medicine_id.toString());
        setSelectedTimes({
            earlyMorning: !!medicine.times.EarlyMorning,
            morning: !!medicine.times.Breakfast,
            afternoon: !!medicine.times.Lunch,
            evening: !!medicine.times.Evening,
            night: !!medicine.times.Dinner,
        });
        setEarlyMorningDetails(
            medicine.times.EarlyMorning
                ? {
                      dosage: medicine.times.EarlyMorning.dosage,
                      quantity: medicine.times.EarlyMorning.quantity,
                      timeToTake: medicine.times.EarlyMorning.time_to_take,
                  }
                : { ...defaultMedicineDetails }
        );
        setMorningDetails(
            medicine.times.Breakfast
                ? {
                      dosage: medicine.times.Breakfast.dosage,
                      quantity: medicine.times.Breakfast.quantity,
                      timeToTake: medicine.times.Breakfast.time_to_take,
                  }
                : { ...defaultMedicineDetails }
        );
        setAfternoonDetails(
            medicine.times.Lunch
                ? {
                      dosage: medicine.times.Lunch.dosage,
                      quantity: medicine.times.Lunch.quantity,
                      timeToTake: medicine.times.Lunch.time_to_take,
                  }
                : { ...defaultMedicineDetails }
        );
        setEveningDetails(
            medicine.times.Evening
                ? {
                      dosage: medicine.times.Evening.dosage,
                      quantity: medicine.times.Evening.quantity,
                      timeToTake: medicine.times.Evening.time_to_take,
                  }
                : { ...defaultMedicineDetails }
        );
        setNightDetails(
            medicine.times.Dinner
                ? {
                      dosage: medicine.times.Dinner.dosage,
                      quantity: medicine.times.Dinner.quantity,
                      timeToTake: medicine.times.Dinner.time_to_take,
                  }
                : { ...defaultMedicineDetails }
        );
    }, [medicine, isOpen]);

    const handleOpenChange = (open: boolean) => {
        if (!open) onClose();
    };

    function validate() {
        if (!selectedMedicine) {
            toast.error("Please select a medicine");
            return false;
        }
        if (
            !selectedTimes.earlyMorning &&
            !selectedTimes.morning &&
            !selectedTimes.afternoon &&
            !selectedTimes.evening &&
            !selectedTimes.night
        ) {
            toast.error("Please select at least one time");
            return false;
        }
        if (
            selectedTimes.earlyMorning &&
            (!earlyMorningDetails.dosage ||
                earlyMorningDetails.quantity === undefined ||
                !earlyMorningDetails.timeToTake)
        ) {
            toast.error("Please fill all details for Early Morning");
            return false;
        }
        if (
            selectedTimes.morning &&
            (!morningDetails.dosage || morningDetails.quantity === undefined || !morningDetails.timeToTake)
        ) {
            toast.error("Please fill all details for Morning");
            return false;
        }
        if (
            selectedTimes.afternoon &&
            (!afternoonDetails.dosage || afternoonDetails.quantity === undefined || !afternoonDetails.timeToTake)
        ) {
            toast.error("Please fill all details for Afternoon");
            return false;
        }
        if (
            selectedTimes.evening &&
            (!eveningDetails.dosage || eveningDetails.quantity === undefined || !eveningDetails.timeToTake)
        ) {
            toast.error("Please fill all details for Evening");
            return false;
        }
        if (
            selectedTimes.night &&
            (!nightDetails.dosage || nightDetails.quantity === undefined || !nightDetails.timeToTake)
        ) {
            toast.error("Please fill all details for Night");
            return false;
        }
        return true;
    }

    async function handleSave() {
        if (!consultationId || !medicine || !selectedMedicine) return;
        if (!validate()) return;

        const medicineChanged = Number(selectedMedicine) !== medicine.medicine_id;

        try {
            if (medicineChanged) {
                await createPrescription({
                    consultationId,
                    prescriptionDetails: [
                        ...(selectedTimes.earlyMorning && earlyMorningDetails.quantity !== undefined
                            ? [
                                  {
                                      medicineId: Number(selectedMedicine),
                                      dosage: earlyMorningDetails.dosage,
                                      quantity: earlyMorningDetails.quantity,
                                      timeToTake: earlyMorningDetails.timeToTake,
                                      unit: "mg",
                                      mealType: "EarlyMorning",
                                  },
                              ]
                            : []),
                        ...(selectedTimes.morning && morningDetails.quantity !== undefined
                            ? [
                                  {
                                      medicineId: Number(selectedMedicine),
                                      dosage: morningDetails.dosage,
                                      quantity: morningDetails.quantity,
                                      timeToTake: morningDetails.timeToTake,
                                      unit: "mg",
                                      mealType: "Breakfast",
                                  },
                              ]
                            : []),
                        ...(selectedTimes.afternoon && afternoonDetails.quantity !== undefined
                            ? [
                                  {
                                      medicineId: Number(selectedMedicine),
                                      dosage: afternoonDetails.dosage,
                                      quantity: afternoonDetails.quantity,
                                      timeToTake: afternoonDetails.timeToTake,
                                      unit: "mg",
                                      mealType: "Lunch",
                                  },
                              ]
                            : []),
                        ...(selectedTimes.evening && eveningDetails.quantity !== undefined
                            ? [
                                  {
                                      medicineId: Number(selectedMedicine),
                                      dosage: eveningDetails.dosage,
                                      quantity: eveningDetails.quantity,
                                      timeToTake: eveningDetails.timeToTake,
                                      unit: "mg",
                                      mealType: "Evening",
                                  },
                              ]
                            : []),
                        ...(selectedTimes.night && nightDetails.quantity !== undefined
                            ? [
                                  {
                                      medicineId: Number(selectedMedicine),
                                      dosage: nightDetails.dosage,
                                      quantity: nightDetails.quantity,
                                      timeToTake: nightDetails.timeToTake,
                                      unit: "mg",
                                      mealType: "Dinner",
                                  },
                              ]
                            : []),
                    ],
                });
            } else {
                const mealMap: {
                    key: keyof typeof medicine.times;
                    active: boolean;
                    details: MedicineDetails;
                    mealType: string;
                }[] = [
                    {
                        key: "EarlyMorning",
                        active: selectedTimes.earlyMorning,
                        details: earlyMorningDetails,
                        mealType: "EarlyMorning",
                    },
                    { key: "Breakfast", active: selectedTimes.morning, details: morningDetails, mealType: "Breakfast" },
                    { key: "Lunch", active: selectedTimes.afternoon, details: afternoonDetails, mealType: "Lunch" },
                    { key: "Evening", active: selectedTimes.evening, details: eveningDetails, mealType: "Evening" },
                    { key: "Dinner", active: selectedTimes.night, details: nightDetails, mealType: "Dinner" },
                ];

                for (const meal of mealMap) {
                    const existing = medicine.times[meal.key];
                    if (meal.active && meal.details.quantity !== undefined) {
                        if (existing) {
                            await updatePrescription({
                                prescriptionId: existing.prescription_id,
                                dosage: meal.details.dosage,
                                timeToTake: meal.details.timeToTake,
                                quantity: meal.details.quantity,
                                unit: "mg",
                                mealType: meal.mealType,
                                medicineId: Number(selectedMedicine),
                            });
                        } else {
                            await createPrescription({
                                consultationId,
                                prescriptionDetails: [
                                    {
                                        medicineId: Number(selectedMedicine),
                                        dosage: meal.details.dosage,
                                        quantity: meal.details.quantity,
                                        timeToTake: meal.details.timeToTake,
                                        unit: "mg",
                                        mealType: meal.mealType,
                                    },
                                ],
                            });
                        }
                    }
                }
            }

            await queryClient.invalidateQueries({ queryKey: queryKeys.prescriptions.all });
            toast.success("Prescription updated successfully");
            onClose();
        } catch {
            toast.error("Failed to update prescription");
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle>Edit Medication</DialogTitle>
                    <DialogDescription>Update the medicine and dosage schedule.</DialogDescription>
                </DialogHeader>

                <div className="flex-1 grid overflow-auto pl-6 pr-2">
                    <ScrollArea className="overflow-hidden pr-4">
                        <div className="pt-2 pb-10 flex flex-col gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Medicine</CardTitle>
                                    <CardDescription>You can change the medicine if needed.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-2">
                                        <Label>Medicine Name</Label>
                                        <Select
                                            value={selectedMedicine || ""}
                                            onValueChange={(value) => setSelectedMedicine(value)}
                                        >
                                            <SelectTrigger className="w-full max-w-xs">
                                                <SelectValue placeholder="Select Medicine" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {medicineOptions.map((option) => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Dosage Schedule</CardTitle>
                                    <CardDescription>Update dosage for selected times</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-4">
                                        <Label>Select Times</Label>
                                        <div className="flex flex-wrap items-center gap-6">
                                            {[
                                                { key: "earlyMorning", label: "Early Morning" },
                                                { key: "morning", label: "Morning" },
                                                { key: "afternoon", label: "Afternoon" },
                                                { key: "evening", label: "Evening" },
                                                { key: "night", label: "Night" },
                                            ].map(({ key, label }) => (
                                                <div key={key} className="flex items-center gap-2">
                                                    <Checkbox
                                                        id={key}
                                                        checked={selectedTimes[key as keyof typeof selectedTimes]}
                                                        onCheckedChange={() =>
                                                            setSelectedTimes((prev) => ({
                                                                ...prev,
                                                                [key]: !prev[key as keyof typeof prev],
                                                            }))
                                                        }
                                                    />
                                                    <Label htmlFor={key}>{label}</Label>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-4 grid gap-6">
                                            {selectedTimes.earlyMorning && (
                                                <MedicineDetailsForm
                                                    label="Early Morning"
                                                    details={earlyMorningDetails}
                                                    onChange={setEarlyMorningDetails}
                                                />
                                            )}
                                            {selectedTimes.morning && (
                                                <MedicineDetailsForm
                                                    label="Morning"
                                                    details={morningDetails}
                                                    onChange={setMorningDetails}
                                                />
                                            )}
                                            {selectedTimes.afternoon && (
                                                <MedicineDetailsForm
                                                    label="Afternoon"
                                                    details={afternoonDetails}
                                                    onChange={setAfternoonDetails}
                                                />
                                            )}
                                            {selectedTimes.evening && (
                                                <MedicineDetailsForm
                                                    label="Evening"
                                                    details={eveningDetails}
                                                    onChange={setEveningDetails}
                                                />
                                            )}
                                            {selectedTimes.night && (
                                                <MedicineDetailsForm
                                                    label="Night"
                                                    details={nightDetails}
                                                    onChange={setNightDetails}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="mt-2 flex justify-end gap-4">
                                <Button variant="outline" onClick={onClose} disabled={isPending}>
                                    Cancel
                                </Button>
                                <Button disabled={isPending} onClick={handleSave}>
                                    {isPending ? "Saving..." : "Save Changes"}
                                </Button>
                            </div>
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function MedicineDetailsForm({
    label,
    details,
    onChange,
}: {
    label: string;
    details: MedicineDetails;
    onChange: (details: MedicineDetails) => void;
}) {
    return (
        <div>
            <p className="text-lg font-semibold">{label}</p>
            <div className="mt-2 grid grid-cols-3 gap-4">
                <div className="grid gap-2">
                    <Label>Dosage</Label>
                    <Input
                        type="number"
                        placeholder="Enter dosage"
                        value={details.dosage}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || Number(value) >= 0) onChange({ ...details, dosage: value });
                        }}
                    />
                </div>
                <div className="grid gap-2">
                    <Label>Quantity</Label>
                    <Input
                        type="number"
                        placeholder="Enter quantity"
                        value={details.quantity ?? ""}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || Number(value) >= 0)
                                onChange({ ...details, quantity: value === "" ? undefined : Number(value) });
                        }}
                    />
                </div>
                <div className="grid gap-2">
                    <Label>Time to take</Label>
                    <Select
                        value={details.timeToTake}
                        onValueChange={(value) => onChange({ ...details, timeToTake: value })}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select Time" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Before Meal">Before Meal</SelectItem>
                            <SelectItem value="After Meal">After Meal</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
}
