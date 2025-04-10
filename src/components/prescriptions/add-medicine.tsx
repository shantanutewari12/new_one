import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

type AddMedicineProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
};

export default function AddMedicine({ isOpen, onClose }: AddMedicineProps) {
    const handleClose = () => {
        onClose(false);
    };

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
                                        <Select>
                                            <SelectTrigger className="w-full max-w-xs">
                                                <SelectValue placeholder="Select Medicine" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="paracetamol">Paracetamol</SelectItem>
                                                <SelectItem value="ibuprofen">Ibuprofen</SelectItem>
                                                <SelectItem value="aspirin">Aspirin</SelectItem>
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
                                            <div className="flex items-center gap-6">
                                                <div className="flex items-center gap-2">
                                                    <Checkbox id="morning" />
                                                    <Label htmlFor="morning">Morning</Label>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Checkbox id="afternoon" />
                                                    <Label htmlFor="afternoon">Afternoon</Label>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Checkbox id="night" />
                                                    <Label htmlFor="night">Night</Label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-8 grid gap-6">
                                            {Array.from({ length: 3 }).map((_, index) => (
                                                <div className="grid grid-cols-3 gap-4" key={index}>
                                                    <div className="grid gap-2">
                                                        <Label>Dosage</Label>
                                                        <Input type="number" placeholder="Enter dosage" />
                                                    </div>

                                                    <div className="grid gap-2">
                                                        <Label>Quantity</Label>
                                                        <Input type="number" placeholder="Enter quantity" />
                                                    </div>

                                                    <div className="grid gap-2">
                                                        <Label>Time to take</Label>
                                                        <Select>
                                                            <SelectTrigger className="w-full">
                                                                <SelectValue placeholder="Select Time" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="before-meal">Before Meal</SelectItem>
                                                                <SelectItem value="after-meal">After Meal</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="mt-2 flex justify-end gap-4">
                                <Button variant="outline">Cancel</Button>
                                <Button>Add Medication</Button>
                            </div>
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    );
}
