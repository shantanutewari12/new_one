import { format, parse } from "date-fns";

export function formatDate(date?: string | Date | null): string {
    if (!date) return "";
    try {
        return format(new Date(date), "dd MMM yyyy");
    } catch {
        return "";
    }
}

function isTimeFormat(timeString: string) {
    return /^\d{2}:\d{2}(:\d{2})?$/.test(timeString);
}

export function formatTime(time?: string | Date | null) {
    if (!time) return "";
    try {
        let dateToFormat: Date;

        if (time instanceof Date) {
            dateToFormat = time;
        } else if (typeof time === "string") {
            if (isTimeFormat(time)) {
                const parts = time.split(":");
                if (parts.length === 2) {
                    dateToFormat = parse(time, "HH:mm", new Date());
                } else {
                    dateToFormat = parse(time, "HH:mm:ss", new Date());
                }
            } else {
                // Handle ISO strings or other date strings
                dateToFormat = new Date(time);
            }
        } else {
            return "";
        }

        if (isNaN(dateToFormat.getTime())) return "";

        return format(dateToFormat, "HH:mm");
    } catch {
        return "";
    }
}
