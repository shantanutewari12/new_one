import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar, Clock, Pencil, Plus, Trash } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import AddMedicine from "./add-medicine";

type AddPrescriptionProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
    consultationId?: number | null;
};

export default function AddPrescription({ isOpen, onClose, consultationId }: AddPrescriptionProps) {
    const [isAddMedicineOpen, setIsAddMedicineOpen] = useState(false);
    const handleClose = () => {
        onClose(false);
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) handleClose();
    };

    return (
        <>
            <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                    <DialogHeader className="p-6 pb-0">
                        <DialogTitle className="flex items-center gap-4">
                            <span>Appointment #123</span>
                            <div className="flex items-center gap-3 font-normal text-sm">
                                <div className="flex items-center gap-1">
                                    <Calendar className="size-4 text-muted-foreground/75" />
                                    <span className="text-foreground">2024-01-01</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="size-4 text-muted-foreground/75" />
                                    <span className="text-foreground">10:00 AM</span>
                                </div>
                            </div>
                        </DialogTitle>
                        <DialogDescription>Patient presented with chronic headache.</DialogDescription>
                    </DialogHeader>

                    <div className="flex-1 grid overflow-auto pl-6 pr-2">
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
                                <div className="flex flex-col gap-4">
                                    {Array.from({ length: 4 }).map((_, index) => (
                                        <div key={index} className="bg-muted/30 border p-4 rounded-lg">
                                            <div className="flex items-center justify-between">
                                                <div className="font-semibold text-base">Paracetamol</div>
                                                <div className="ml-auto flex items-center gap-2">
                                                    <Button variant="outline" size="icon">
                                                        <Pencil />
                                                    </Button>
                                                    <Button variant="outline" size="icon">
                                                        <Trash />
                                                    </Button>
                                                </div>
                                            </div>
                                            <div className="mt-3 grid grid-cols-3 gap-x-4">
                                                <div className="border p-4 rounded-lg bg-background">
                                                    <div className="text-sm font-medium bg-secondary p-2 rounded-lg text-center">
                                                        Morning
                                                    </div>
                                                    <div className="mt-2 flex items-center justify-between gap-2">
                                                        <Badge variant="outline">
                                                            <span className="text-muted-foreground">Qty:</span> 2
                                                        </Badge>
                                                        <Badge variant="outline">
                                                            <span className="text-muted-foreground">Dosage:</span> 10mg
                                                        </Badge>
                                                        <Badge variant="outline">Before Meal</Badge>
                                                    </div>
                                                </div>
                                                <div className="border p-4 rounded-lg bg-background">
                                                    <div className="text-sm font-medium bg-secondary p-2 rounded-lg text-center">
                                                        Afternoon
                                                    </div>
                                                    <div className="mt-2 flex items-center justify-between gap-2">
                                                        <Badge variant="outline">
                                                            <span className="text-muted-foreground">Qty:</span> 2
                                                        </Badge>
                                                        <Badge variant="outline">
                                                            <span className="text-muted-foreground">Dosage:</span> 10mg
                                                        </Badge>
                                                        <Badge variant="outline">Before Meal</Badge>
                                                    </div>
                                                </div>
                                                <div className="border p-4 rounded-lg bg-background">
                                                    <div className="text-sm font-medium bg-secondary p-2 rounded-lg text-center">
                                                        Night
                                                    </div>
                                                    <div className="mt-2 flex items-center justify-between gap-2">
                                                        <Badge variant="outline">
                                                            <span className="text-muted-foreground">Qty:</span> 2
                                                        </Badge>
                                                        <Badge variant="outline">
                                                            <span className="text-muted-foreground">Dosage:</span> 10mg
                                                        </Badge>
                                                        <Badge variant="outline">Before Meal</Badge>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollArea>
                    </div>
                </DialogContent>
            </Dialog>
            <AddMedicine isOpen={isAddMedicineOpen} onClose={setIsAddMedicineOpen} consultationId={consultationId} />
        </>
    );
}
