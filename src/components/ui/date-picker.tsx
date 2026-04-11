"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function DatePicker({
    value,
    onChange,
    placeholder = "Pick a date",
    className,
    disablePast = false,
}: {
    value?: Date;
    onChange?: (value: Date | undefined) => void;
    placeholder?: string;
    className?: string;
    disablePast?: boolean;
}) {
    const [date, setDate] = React.useState<Date>();

    const handleChange = (date: Date | undefined) => {
        setDate(date);
        if (onChange) onChange(date);
    };

    React.useEffect(() => {
        if (value) setDate(value);
    }, [value]);

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);

    return (
        <div className={cn("grid gap-2", className)}>
            <Popover modal={true}>
                <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                    >
                        <CalendarIcon />
                        {date ? format(date, "PPP") : <span>{placeholder}</span>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" onOpenAutoFocus={(e) => e.preventDefault()}>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleChange}
                        initialFocus
                        disabled={disablePast ? (d) => d < yesterday : undefined}
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
}

export function DateRangePicker({
    className,
    value,
    onChange,
    placeholder = "Pick a date",
}: {
    className?: string;
    value?: DateRange | undefined;
    onChange?: (value: DateRange | undefined) => void;
    placeholder?: string;
}) {
    const [date, setDate] = React.useState<DateRange | undefined>(undefined);

    const handleChange = (date: DateRange | undefined) => {
        setDate(date);
        if (onChange) onChange(date);
    };

    React.useEffect(() => {
        setDate(value);
    }, [value]);

    return (
        <div className={cn("grid gap-2", className)}>
            <Popover modal={true}>
                <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                    >
                        <CalendarIcon />
                        {date?.from ? (
                            date.to ? (
                                <>
                                    {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                                </>
                            ) : (
                                format(date.from, "LLL dd, y")
                            )
                        ) : (
                            <span>{placeholder}</span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start" onOpenAutoFocus={(e) => e.preventDefault()}>
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={handleChange}
                        numberOfMonths={2}
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
}
