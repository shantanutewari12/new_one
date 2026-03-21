import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, CircleCheckBig, CircleX, Clock, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useGetPrescriptionsByConsultationId } from "@/hooks/api/prescriptions";
import DataWrapper from "@/components/data-wrapper";
import { useGetMedicationTrackingByPatientId } from "@/hooks/api";
import { formatDate, formatTime } from "@/lib/date-utils";

type PrescriptionsProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
    consultationId?: number | null;
    isLatest: boolean;
};

type MedicineStatus = "Taken" | "Missed" | "Pending";

export default function Prescriptions({ isOpen, onClose, consultationId }: PrescriptionsProps) {
    const { data, isLoading, isError } = useGetPrescriptionsByConsultationId(consultationId);
    const {
        data: medicationTrackingData,
        isLoading: medicationTrackingLoading,
        isError: medicationTrackingError,
    } = useGetMedicationTrackingByPatientId(data?.consultation.patient_id);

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

    function getMedicationTracking(trackingData: NonNullable<typeof medicationTrackingData>["tracking"]) {
        type TimeKey = "earlyMorning" | "morning" | "afternoon" | "evening" | "night";

        type MedicineEntry = {
            name: string;
            earlyMorning: MedicineStatus | null;
            morning: MedicineStatus | null;
            afternoon: MedicineStatus | null;
            evening: MedicineStatus | null;
            night: MedicineStatus | null;
        };
        type GroupedData = {
            [date: string]: {
                [medicineName: string]: MedicineEntry;
            };
        };

        const timeMap: Record<string, TimeKey> = {
            EarlyMorning: "earlyMorning",
            Breakfast: "morning",
            Lunch: "afternoon",
            Evening: "evening",
            Dinner: "night",
        };

        const groupedData: GroupedData = {};

        trackingData.forEach((entry) => {
            const rawDate = entry.medication_date;
            if (!rawDate) return;

            const date = new Date(rawDate).toISOString().split("T")[0];

            if (!groupedData[date]) {
                groupedData[date] = {};
            }

            const medName = entry.medicine_name;
            if (!groupedData[date][medName]) {
                groupedData[date][medName] = {
                    name: medName,
                    earlyMorning: null,
                    morning: null,
                    afternoon: null,
                    evening: null,
                    night: null,
                };
            }

            const timeKey = timeMap[entry.meal_type];
            if (timeKey && entry.status) {
                groupedData[date][medName][timeKey] = entry.status as MedicineStatus;
            }
        });

        return Object.entries(groupedData).map(([date, medicinesMap]) => ({
            date,
            medicines: Object.values(medicinesMap),
        }));
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogContent className="h-full w-[95%] max-h-[min(90%,1000px)] sm:max-w-5xl flex flex-col p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="flex items-center gap-4">
                        <span>Appointment #{consultationId}</span>
                        {!!data && (
                            <div className="flex items-center gap-3 font-normal text-sm">
                                <div className="flex items-center gap-1">
                                    <Calendar className="size-4 text-muted-foreground/75" />
                                    <span className="text-foreground">{formatDate(data.consultation.date_time)}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="size-4 text-muted-foreground/75" />
                                    <span className="text-foreground">{formatTime(data.consultation.date_time)}</span>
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

                <div className="flex-1 grid overflow-auto pl-6 pr-2">
                    <ScrollArea className="overflow-hidden pr-4">
                        <div className="pt-2 pb-10">
                            <DataWrapper data={data} isLoading={isLoading} isError={isError}>
                                <div>
                                    <Accordion
                                        type="single"
                                        collapsible
                                        className="w-full space-y-2"
                                        defaultValue="prescription"
                                    >
                                        <AccordionItem
                                            value="prescription"
                                            className="rounded-lg border bg-background px-4 py-1"
                                        >
                                            <AccordionTrigger className="py-2 leading-6 hover:no-underline">
                                                Prescription Details
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-2 pr-4">
                                                <Table>
                                                    <TableHeader>
                                                        <TableRow>
                                                            <TableHead>Medicine</TableHead>
                                                            <TableHead className="w-32">Early Morning</TableHead>
                                                            <TableHead className="w-32">Morning</TableHead>
                                                            <TableHead className="w-32">Afternoon</TableHead>
                                                            <TableHead className="w-32">Evening</TableHead>
                                                            <TableHead className="w-32">Night</TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {getLatestPrescription(data?.prescriptions || []).map(
                                                            (item, index) => (
                                                                <TableRow key={index}>
                                                                    <TableCell>{item.name}</TableCell>
                                                                    <TableCell className="w-32">
                                                                        {item.times.EarlyMorning
                                                                            ? `${item.times.EarlyMorning.dosage} ${item.times.EarlyMorning.unit}, ${item.times.EarlyMorning.time_to_take}`
                                                                            : ""}
                                                                    </TableCell>
                                                                    <TableCell className="w-32">
                                                                        {item.times.Breakfast
                                                                            ? `${item.times.Breakfast.dosage} ${item.times.Breakfast.unit}, ${item.times.Breakfast.time_to_take}`
                                                                            : ""}
                                                                    </TableCell>
                                                                    <TableCell className="w-32">
                                                                        {item.times.Lunch
                                                                            ? `${item.times.Lunch.dosage} ${item.times.Lunch.unit}, ${item.times.Lunch.time_to_take}`
                                                                            : ""}
                                                                    </TableCell>
                                                                    <TableCell className="w-32">
                                                                        {item.times.Evening
                                                                            ? `${item.times.Evening.dosage} ${item.times.Evening.unit}, ${item.times.Evening.time_to_take}`
                                                                            : ""}
                                                                    </TableCell>
                                                                    <TableCell className="w-32">
                                                                        {item.times.Dinner
                                                                            ? `${item.times.Dinner.dosage} ${item.times.Dinner.unit}, ${item.times.Dinner.time_to_take}`
                                                                            : ""}
                                                                    </TableCell>
                                                                </TableRow>
                                                            )
                                                        )}
                                                    </TableBody>
                                                </Table>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>

                                    <DataWrapper
                                        data={medicationTrackingData?.tracking}
                                        isLoading={medicationTrackingLoading}
                                        isError={medicationTrackingError}
                                        noDataText="No medication tracking data available"
                                        errorText="Failed to load medication tracking data"
                                    >
                                        <Accordion type="multiple" className="mt-4 w-full flex flex-col gap-4">
                                            {getMedicationTracking(medicationTrackingData?.tracking || []).map(
                                                (details, index) => (
                                                    <AccordionItem
                                                        value={details.date.toString()}
                                                        key={index}
                                                        className="rounded-lg border bg-background px-4 py-1"
                                                    >
                                                        <AccordionTrigger className="py-2 leading-6 hover:no-underline group">
                                                            <div className="flex-1 flex items-center justify-between gap-6 h-9">
                                                                <div className="flex items-center gap-2">
                                                                    <Calendar className="size-4 text-muted-foreground/75" />
                                                                    {formatDate(details.date)}
                                                                </div>

                                                                <div className="flex-1 flex items-center justify-end transition-all ease-in-out duration-200 group-data-[state=open]:opacity-0 group-data-[state=open]:pointer-events-none group-data-[state=open]:translate-y-6">
                                                                    <div className="w-32 pl-1">
                                                                        <PrescriptionStatus
                                                                            status={
                                                                                details.medicines.every(
                                                                                    (item) =>
                                                                                        item.earlyMorning === "Taken"
                                                                                )
                                                                                    ? "Taken"
                                                                                    : details.medicines.some(
                                                                                            (item) =>
                                                                                                item.earlyMorning ===
                                                                                                "Missed"
                                                                                        )
                                                                                      ? "Missed"
                                                                                      : null
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="w-32 pl-1">
                                                                        <PrescriptionStatus
                                                                            status={
                                                                                details.medicines.every(
                                                                                    (item) => item.morning === "Taken"
                                                                                )
                                                                                    ? "Taken"
                                                                                    : details.medicines.some(
                                                                                            (item) =>
                                                                                                item.morning ===
                                                                                                "Missed"
                                                                                        )
                                                                                      ? "Missed"
                                                                                      : null
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="w-32 pl-1">
                                                                        <PrescriptionStatus
                                                                            status={
                                                                                details.medicines.every(
                                                                                    (item) => item.afternoon === "Taken"
                                                                                )
                                                                                    ? "Taken"
                                                                                    : details.medicines.some(
                                                                                            (item) =>
                                                                                                item.afternoon ===
                                                                                                "Missed"
                                                                                        )
                                                                                      ? "Missed"
                                                                                      : null
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="w-32 pl-1">
                                                                        <PrescriptionStatus
                                                                            status={
                                                                                details.medicines.every(
                                                                                    (item) => item.evening === "Taken"
                                                                                )
                                                                                    ? "Taken"
                                                                                    : details.medicines.some(
                                                                                            (item) =>
                                                                                                item.evening ===
                                                                                                "Missed"
                                                                                        )
                                                                                      ? "Missed"
                                                                                      : null
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="w-32 pl-1">
                                                                        <PrescriptionStatus
                                                                            status={
                                                                                details.medicines.every(
                                                                                    (item) => item.night === "Taken"
                                                                                )
                                                                                    ? "Taken"
                                                                                    : details.medicines.some(
                                                                                            (item) =>
                                                                                                item.night === "Missed"
                                                                                        )
                                                                                      ? "Missed"
                                                                                      : null
                                                                            }
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </AccordionTrigger>
                                                        <AccordionContent className="py-2 pr-4 z-10">
                                                            <div>
                                                                <Table containerClassName="border-0">
                                                                    <TableHeader>
                                                                        <TableRow>
                                                                            <TableHead>Medicine</TableHead>
                                                                            <TableHead>Early Morning</TableHead>
                                                                            <TableHead>Morning</TableHead>
                                                                            <TableHead>Afternoon</TableHead>
                                                                            <TableHead>Evening</TableHead>
                                                                            <TableHead>Night</TableHead>
                                                                        </TableRow>
                                                                    </TableHeader>
                                                                    <TableBody>
                                                                        {details.medicines.map((item, index) => (
                                                                            <TableRow key={index}>
                                                                                <TableCell>{item.name}</TableCell>
                                                                                <TableCell className="w-32 py-2.5">
                                                                                    <div className="flex justify-start">
                                                                                        <PrescriptionStatus
                                                                                            status={item.earlyMorning}
                                                                                        />
                                                                                    </div>
                                                                                </TableCell>
                                                                                <TableCell className="w-32 py-2.5">
                                                                                    <div className="flex justify-start">
                                                                                        <PrescriptionStatus
                                                                                            status={item.morning}
                                                                                        />
                                                                                    </div>
                                                                                </TableCell>
                                                                                <TableCell className="w-32 py-2.5">
                                                                                    <div className="flex justify-start">
                                                                                        <PrescriptionStatus
                                                                                            status={item.afternoon}
                                                                                        />
                                                                                    </div>
                                                                                </TableCell>
                                                                                <TableCell className="w-32 py-2.5">
                                                                                    <div className="flex justify-start">
                                                                                        <PrescriptionStatus
                                                                                            status={item.evening}
                                                                                        />
                                                                                    </div>
                                                                                </TableCell>
                                                                                <TableCell className="w-32 py-2.5">
                                                                                    <div className="flex justify-start">
                                                                                        <PrescriptionStatus
                                                                                            status={item.night}
                                                                                        />
                                                                                    </div>
                                                                                </TableCell>
                                                                            </TableRow>
                                                                        ))}
                                                                    </TableBody>
                                                                </Table>
                                                            </div>
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                )
                                            )}
                                        </Accordion>
                                    </DataWrapper>
                                </div>
                            </DataWrapper>
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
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
