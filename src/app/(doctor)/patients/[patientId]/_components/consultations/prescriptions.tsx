import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, CircleCheckBig, CircleX, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";

const items = [
    {
        id: "1",
        title: "What makes Origin UI different?",
        content:
            "Origin UI focuses on developer experience and performance. Built with TypeScript, it offers excellent type safety, follows accessibility standards, and provides comprehensive documentation with regular updates.",
    },
    {
        id: "2",
        title: "How can I customize the components?",
        content:
            "Use our CSS variables for global styling, or className and style props for component-specific changes. We support CSS modules, Tailwind, and dark mode out of the box.",
    },
    {
        id: "3",
        title: "Is Origin UI optimized for performance?",
        content:
            "Yes, with tree-shaking, code splitting, and minimal runtime overhead. Most components are under 5KB gzipped.",
    },
    {
        id: "4",
        title: "How accessible are the components?",
        content:
            "All components follow WAI-ARIA standards, featuring proper ARIA attributes, keyboard navigation, and screen reader support. Regular testing ensures compatibility with NVDA, VoiceOver, and JAWS.",
    },
];

type PrescriptionsProps = {
    isOpen: boolean;
    onClose(open: boolean): void;
};

export default function Prescriptions({ isOpen, onClose }: PrescriptionsProps) {
    const handleClose = () => {
        onClose(false);
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) handleClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger>Open</DialogTrigger>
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
                    <ScrollArea className="overflow-hidden pr-4">
                        <div className="pt-2 pb-10">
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
                                                    <TableHead className="w-44">Morning</TableHead>
                                                    <TableHead className="w-44">Afternoon</TableHead>
                                                    <TableHead className="w-44">Evening</TableHead>
                                                    <TableHead className="w-44">Night</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {[
                                                    {
                                                        medicine: "Paracetamol",
                                                        morning: "100mg, Before Meal",
                                                        afternoon: "10mg",
                                                        evening: "10mg",
                                                        night: "10mg",
                                                    },
                                                    {
                                                        medicine: "Paracetamol",
                                                        morning: "100mg, Before Meal",
                                                        afternoon: "100mg, Before Meal",
                                                        evening: "100mg, Before Meal",
                                                        night: "100mg, Before Meal",
                                                    },
                                                    {
                                                        medicine: "Paracetamol",
                                                        morning: "100mg, Before Meal",
                                                        afternoon: "100mg, Before Meal",
                                                        evening: "100mg, Before Meal",
                                                        night: "100mg, Before Meal",
                                                    },
                                                ].map((item, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell>{item.medicine}</TableCell>
                                                        <TableCell className="w-44">{item.morning}</TableCell>
                                                        <TableCell className="w-44">{item.afternoon}</TableCell>
                                                        <TableCell className="w-44">{item.evening}</TableCell>
                                                        <TableCell className="w-44">{item.night}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>

                            <Accordion type="multiple" className="mt-4 w-full flex flex-col gap-4">
                                {items.map((item) => (
                                    <AccordionItem
                                        value={item.id}
                                        key={item.id}
                                        className="rounded-lg border bg-background px-4 py-1"
                                    >
                                        <AccordionTrigger className="py-2 leading-6 hover:no-underline group">
                                            <div className="flex-1 flex items-center justify-between gap-6 h-9">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="size-4 text-muted-foreground/75" /> 02 Mar 2025
                                                </div>

                                                <div className="flex-1 flex items-center justify-end transition-all ease-in-out duration-200 group-data-[state=open]:opacity-0 group-data-[state=open]:pointer-events-none group-data-[state=open]:translate-y-6">
                                                    <div className="w-44 pl-3.5">
                                                        <PrescriptionStatus status="taken" />
                                                    </div>
                                                    <div className="w-44 pl-3.5">
                                                        <PrescriptionStatus status="pending" />
                                                    </div>
                                                    <div className="w-44 pl-3.5">
                                                        <PrescriptionStatus status="missed" />
                                                    </div>
                                                    <div className="w-44 pl-3.5">
                                                        <PrescriptionStatus status="pending" />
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
                                                            <TableHead>Morning</TableHead>
                                                            <TableHead>Afternoon</TableHead>
                                                            <TableHead>Evening</TableHead>
                                                            <TableHead>Night</TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {[
                                                            {
                                                                medicine: "Paracetamol 300mg",
                                                                morning: "taken" as const,
                                                                afternoon: "pending" as const,
                                                                evening: "pending" as const,
                                                                night: "pending" as const,
                                                            },
                                                            {
                                                                medicine: "Paracetamol 300mg",
                                                                morning: "taken" as const,
                                                                afternoon: "taken" as const,
                                                                evening: "missed" as const,
                                                                night: "taken" as const,
                                                            },
                                                            {
                                                                medicine: "Paracetamol 300mg",
                                                                morning: "taken" as const,
                                                                afternoon: "missed" as const,
                                                                evening: "missed" as const,
                                                                night: "missed" as const,
                                                            },
                                                        ].map((item, index) => (
                                                            <TableRow key={index}>
                                                                <TableCell>{item.medicine}</TableCell>
                                                                <TableCell className="w-44 py-2.5">
                                                                    <PrescriptionStatus status={item.morning} />
                                                                </TableCell>
                                                                <TableCell className="w-44 py-2.5">
                                                                    <PrescriptionStatus status={item.afternoon} />
                                                                </TableCell>
                                                                <TableCell className="w-44 py-2.5">
                                                                    <PrescriptionStatus status={item.evening} />
                                                                </TableCell>
                                                                <TableCell className="w-44 py-2.5">
                                                                    <PrescriptionStatus status={item.night} />
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function PrescriptionStatus({ status }: { status: "taken" | "pending" | "missed" }) {
    if (status === "taken")
        return (
            <Badge
                variant="outline"
                className="py-2 w-24 gap-2 [&>svg]:size-4 bg-[#4cd964] dark:bg-[#4cd964]/70 text-white"
            >
                <CircleCheckBig /> Taken
            </Badge>
        );
    if (status === "missed")
        return (
            <Badge
                variant="outline"
                className="py-2 w-24 gap-2 [&>svg]:size-4 bg-[#ff3b30] dark:bg-[#ff3b30]/70 text-white"
            >
                <CircleX /> Missed
            </Badge>
        );
    if (status === "pending")
        return (
            <Badge
                variant="outline"
                className="py-2 w-24 gap-2 [&>svg]:size-4 bg-gray-100 dark:bg-gray-800 text-muted-foreground"
            >
                <Clock /> Pending
            </Badge>
        );
    return null;
}
