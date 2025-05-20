import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useGetAllMedicines } from "@/hooks/api";
import { useMemo, useState } from "react";
import { useCreatePrescription } from "@/hooks/api/prescriptions";
import { toast } from "sonner";

type AddMedicineProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
    consultationId?: number | null;
};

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

export default function AddMedicine({ isOpen, onClose, consultationId }: AddMedicineProps) {
    const [selectedMedicine, setSelectedMedicine] = useState<string | null>(null);
    const [selectedTimes, setSelectedTimes] = useState<{
        earlyMorning: boolean;
        morning: boolean;
        afternoon: boolean;
        evening: boolean;
        night: boolean;
    }>({
        earlyMorning: true,
        morning: true,
        afternoon: true,
        evening: true,
        night: true,
    });

    const [earlyMorningDetails, setEarlyMorningDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [morningDetails, setMorningDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [afternoonDetails, setAfternoonDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [eveningDetails, setEveningDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });
    const [nightDetails, setNightDetails] = useState<MedicineDetails>({ ...defaultMedicineDetails });

    const { data: medicines } = useGetAllMedicines();
    const medicineOptions = useMemo(
        () =>
            medicines?.map((medicine) => ({
                label: medicine.name,
                value: medicine.medicine_id.toString(),
            })) || [],
        [medicines]
    );

    const { mutate: createPrescription, isPending } = useCreatePrescription();

    const handleClose = () => {
        setSelectedMedicine(null);
        setSelectedTimes({
            earlyMorning: true,
            morning: true,
            afternoon: true,
            evening: true,
            night: true,
        });
        setEarlyMorningDetails({ ...defaultMedicineDetails });
        setMorningDetails({ ...defaultMedicineDetails });
        setAfternoonDetails({ ...defaultMedicineDetails });
        setEveningDetails({ ...defaultMedicineDetails });
        setNightDetails({ ...defaultMedicineDetails });
        onClose(false);
    };

    function handleAddMedicine() {
        if (!consultationId) {
            toast.error("Consultation ID is required");
            return;
        }

        if (!selectedMedicine) {
            toast.error("Medicine is required");
            return;
        }

        if (
            selectedTimes.earlyMorning &&
            (!earlyMorningDetails.dosage ||
                earlyMorningDetails.quantity === undefined ||
                !earlyMorningDetails.timeToTake)
        ) {
            toast.error("Please fill all the details for Early Morning");
            return;
        }

        if (
            selectedTimes.morning &&
            (!morningDetails.dosage || morningDetails.quantity === undefined || !morningDetails.timeToTake)
        ) {
            toast.error("Please fill all the details for Morning");
            return;
        }

        if (
            selectedTimes.afternoon &&
            (!afternoonDetails.dosage || afternoonDetails.quantity === undefined || !afternoonDetails.timeToTake)
        ) {
            toast.error("Please fill all the details for Afternoon");
            return;
        }

        if (
            selectedTimes.evening &&
            (!eveningDetails.dosage || eveningDetails.quantity === undefined || !eveningDetails.timeToTake)
        ) {
            toast.error("Please fill all the details for Evening");
            return;
        }

        if (
            selectedTimes.night &&
            (!nightDetails.dosage || nightDetails.quantity === undefined || !nightDetails.timeToTake)
        ) {
            toast.error("Please fill all the details for Night");
            return;
        }

        if (
            !selectedTimes.earlyMorning &&
            !selectedTimes.morning &&
            !selectedTimes.afternoon &&
            !selectedTimes.evening &&
            !selectedTimes.night
        ) {
            toast.error("Please select at least one time");
            return;
        }

        createPrescription(
            {
                consultationId: consultationId,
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
            },
            {
                onSuccess: () => {
                    toast.success("Medicine added successfully");
                    handleClose();
                },
                onError: () => {
                    toast.error("Failed to add medicine");
                },
            }
        );
    }

    const handleOpenChange = (open: boolean) => {
        if (!open) handleClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="flex items-center gap-4">Add Medication</DialogTitle>
                    <DialogDescription>Add a new medication to the prescription.</DialogDescription>
                </DialogHeader>

                <div className="flex-1 grid overflow-auto pl-6 pr-2">
                    <ScrollArea className="overflow-hidden pr-4">
                        <div className="pt-2 pb-10 flex flex-col gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Add Medicine</CardTitle>
                                    <CardDescription>Provide details of the medicine</CardDescription>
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
                                    <CardDescription>Specify dosage for selected times</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div>
                                        <div className="grid gap-4">
                                            <Label>Select Times</Label>
                                            <div className="flex flex-wrap items-center gap-6">
                                                <div className="flex items-center gap-2">
                                                    <Checkbox
                                                        id="earlyMorning"
                                                        checked={selectedTimes.earlyMorning}
                                                        onCheckedChange={() =>
                                                            setSelectedTimes({
                                                                ...selectedTimes,
                                                                earlyMorning: !selectedTimes.earlyMorning,
                                                            })
                                                        }
                                                    />
                                                    <Label htmlFor="earlyMorning">Early Morning</Label>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Checkbox
                                                        id="morning"
                                                        checked={selectedTimes.morning}
                                                        onCheckedChange={() =>
                                                            setSelectedTimes({
                                                                ...selectedTimes,
                                                                morning: !selectedTimes.morning,
                                                            })
                                                        }
                                                    />
                                                    <Label htmlFor="morning">Morning</Label>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Checkbox
                                                        id="afternoon"
                                                        checked={selectedTimes.afternoon}
                                                        onCheckedChange={() =>
                                                            setSelectedTimes({
                                                                ...selectedTimes,
                                                                afternoon: !selectedTimes.afternoon,
                                                            })
                                                        }
                                                    />
                                                    <Label htmlFor="afternoon">Afternoon</Label>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Checkbox
                                                        id="evening"
                                                        checked={selectedTimes.evening}
                                                        onCheckedChange={() =>
                                                            setSelectedTimes({
                                                                ...selectedTimes,
                                                                evening: !selectedTimes.evening,
                                                            })
                                                        }
                                                    />
                                                    <Label htmlFor="evening">Evening</Label>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Checkbox
                                                        id="night"
                                                        checked={selectedTimes.night}
                                                        onCheckedChange={() =>
                                                            setSelectedTimes({
                                                                ...selectedTimes,
                                                                night: !selectedTimes.night,
                                                            })
                                                        }
                                                    />
                                                    <Label htmlFor="night">Night</Label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-8 grid gap-6">
                                            {selectedTimes.earlyMorning && (
                                                <MedicineDetails
                                                    label="Early Morning"
                                                    details={earlyMorningDetails}
                                                    onChange={setEarlyMorningDetails}
                                                />
                                            )}
                                            {selectedTimes.morning && (
                                                <MedicineDetails
                                                    label="Morning"
                                                    details={morningDetails}
                                                    onChange={setMorningDetails}
                                                />
                                            )}
                                            {selectedTimes.afternoon && (
                                                <MedicineDetails
                                                    label="Afternoon"
                                                    details={afternoonDetails}
                                                    onChange={setAfternoonDetails}
                                                />
                                            )}
                                            {selectedTimes.evening && (
                                                <MedicineDetails
                                                    label="Evening"
                                                    details={eveningDetails}
                                                    onChange={setEveningDetails}
                                                />
                                            )}
                                            {selectedTimes.night && (
                                                <MedicineDetails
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
                                <Button variant="outline" onClick={handleClose}>
                                    Cancel
                                </Button>
                                <Button disabled={isPending} onClick={handleAddMedicine}>
                                    {isPending ? "Adding..." : "Add Medication"}
                                </Button>
                            </div>
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function MedicineDetails({
    label,
    details,
    onChange,
}: {
    label: string;
    details: { dosage: string; quantity: number | undefined; timeToTake: string };
    onChange: (details: { dosage: string; quantity: number | undefined; timeToTake: string }) => void;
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
                            if (value === "" || Number(value) >= 0) {
                                onChange({ ...details, dosage: value });
                            }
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
                            if (value === "" || Number(value) >= 0) {
                                onChange({
                                    ...details,
                                    quantity: value === "" ? undefined : Number(value),
                                });
                            }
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
