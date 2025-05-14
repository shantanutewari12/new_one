import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar, Clock, Plus } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useGetPrescriptionsByConsultationId } from "@/hooks/api/prescriptions";
import DataWrapper from "@/components/data-wrapper";
import AddMedicine from "./add-medicine";
import { formatDate, formatTime } from "@/lib/date-utils";

type UpdatePrescriptionProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
    consultationId?: number | null;
};

export default function UpdatePrescription({ isOpen, onClose, consultationId }: UpdatePrescriptionProps) {
    const { data, isLoading, isError } = useGetPrescriptionsByConsultationId(consultationId);

    const [isAddMedicineOpen, setIsAddMedicineOpen] = useState(false);

    const handleClose = () => {
        onClose(false);
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) handleClose();
    };

    function getLatestPrescription(prescriptions: NonNullable<typeof data>["prescriptions"]) {
        const medicineMap = new Map<
            number,
            {
                name: string;
                id: number;
                times: {
                    EarlyMorning?: NonNullable<typeof data>["prescriptions"][number];
                    Breakfast?: NonNullable<typeof data>["prescriptions"][number];
                    Lunch?: NonNullable<typeof data>["prescriptions"][number];
                    Evening?: NonNullable<typeof data>["prescriptions"][number];
                    Dinner?: NonNullable<typeof data>["prescriptions"][number];
                };
            }
        >();

        for (const prescription of prescriptions) {
            const { medicine_id, medicine_name, meal_type } = prescription;

            if (!medicineMap.has(medicine_id)) {
                medicineMap.set(medicine_id, {
                    name: medicine_name,
                    id: medicine_id,
                    times: {},
                });
            }

            const medicine = medicineMap.get(medicine_id)!;
            medicine.times[meal_type as keyof typeof medicine.times] = prescription;
        }

        return Array.from(medicineMap.values());
    }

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
                                            {formatDate(data.consultation.date_time)}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="size-4 text-muted-foreground/75" />
                                        <span className="text-foreground">
                                            {formatTime(data.consultation.date_time)}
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
                                  : !!data
                                    ? data.consultation.condition_description
                                    : ""}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex-1 grid grid-rows-[auto_1fr] overflow-auto pl-6 pr-2">
                        <div className="flex items-center justify-between pb-2 pr-4">
                            <div className="text-lg font-semibold">Prescriptions</div>
                            <div>
                                <Button onClick={() => setIsAddMedicineOpen(true)}>
                                    <Plus />
                                    Add Medicine
                                </Button>
                            </div>
                        </div>
                        <ScrollArea className="overflow-hidden pr-4">
                            <div className="pt-2 pb-10">
                                <DataWrapper data={data?.prescriptions} isLoading={isLoading} isError={isError}>
                                    <div className="flex flex-col gap-4">
                                        {getLatestPrescription(data?.prescriptions || []).map((details) => (
                                            <div key={details.id} className="bg-muted/30 border p-4 rounded-lg">
                                                <div className="flex items-center justify-between">
                                                    <div className="font-semibold text-base">{details.name}</div>
                                                </div>
                                                <div className="mt-3 grid grid-cols-5 gap-x-2">
                                                    {!!details.times.EarlyMorning ? (
                                                        <div className="border p-3 rounded-lg bg-background">
                                                            <div className="text-xs font-medium bg-secondary p-2 rounded-lg text-center">
                                                                Early Morning
                                                            </div>
                                                            <div className="mt-2 flex flex-col items-center justify-between gap-2">
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">Qty:</span>{" "}
                                                                    {details.times.EarlyMorning?.quantity}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">
                                                                        Dosage:
                                                                    </span>{" "}
                                                                    {details.times.EarlyMorning?.dosage}{" "}
                                                                    {details.times.EarlyMorning?.unit}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    {details.times.EarlyMorning?.time_to_take}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div />
                                                    )}
                                                    {!!details.times.Breakfast ? (
                                                        <div className="border p-3 rounded-lg bg-background">
                                                            <div className="text-xs font-medium bg-secondary p-2 rounded-lg text-center">
                                                                Morning
                                                            </div>
                                                            <div className="mt-2 flex flex-col items-center justify-between gap-2">
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">Qty:</span>{" "}
                                                                    {details.times.Breakfast?.quantity}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">
                                                                        Dosage:
                                                                    </span>{" "}
                                                                    {details.times.Breakfast?.dosage}{" "}
                                                                    {details.times.Breakfast?.unit}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    {details.times.Breakfast?.time_to_take}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div />
                                                    )}
                                                    {!!details.times.Lunch ? (
                                                        <div className="border p-3 rounded-lg bg-background">
                                                            <div className="text-xs font-medium bg-secondary p-2 rounded-lg text-center">
                                                                Afternoon
                                                            </div>
                                                            <div className="mt-2 flex flex-col items-center justify-between gap-2">
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">Qty:</span>{" "}
                                                                    {details.times.Lunch?.quantity}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">
                                                                        Dosage:
                                                                    </span>{" "}
                                                                    {details.times.Lunch?.dosage}{" "}
                                                                    {details.times.Lunch?.unit}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    {details.times.Lunch?.time_to_take}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div />
                                                    )}
                                                    {!!details.times.Evening ? (
                                                        <div className="border p-3 rounded-lg bg-background">
                                                            <div className="text-xs font-medium bg-secondary p-2 rounded-lg text-center">
                                                                Evening
                                                            </div>
                                                            <div className="mt-2 flex flex-col items-center justify-between gap-2">
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">Qty:</span>{" "}
                                                                    {details.times.Evening?.quantity}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">
                                                                        Dosage:
                                                                    </span>{" "}
                                                                    {details.times.Evening?.dosage}{" "}
                                                                    {details.times.Evening?.unit}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    {details.times.Evening?.time_to_take}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div />
                                                    )}
                                                    {!!details.times.Dinner ? (
                                                        <div className="border p-3 rounded-lg bg-background">
                                                            <div className="text-xs font-medium bg-secondary p-2 rounded-lg text-center">
                                                                Night
                                                            </div>
                                                            <div className="mt-2 flex flex-col items-center justify-between gap-2">
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">Qty:</span>{" "}
                                                                    {details.times.Dinner?.quantity}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    <span className="text-muted-foreground">
                                                                        Dosage:
                                                                    </span>{" "}
                                                                    {details.times.Dinner?.dosage}{" "}
                                                                    {details.times.Dinner?.unit}
                                                                </Badge>
                                                                <Badge variant="outline">
                                                                    {details.times.Dinner?.time_to_take}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div />
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </DataWrapper>
                            </div>
                        </ScrollArea>
                    </div>
                </DialogContent>
            </Dialog>
            <AddMedicine isOpen={isAddMedicineOpen} onClose={setIsAddMedicineOpen} consultationId={consultationId} />
        </>
    );
}
