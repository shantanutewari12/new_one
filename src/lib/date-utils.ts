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
    return /^\d{2}:\d{2}:\d{2}$/.test(timeString);
}

export function formatTime(time?: string | Date | null) {
    if (!time) return "";
    try {
        let dateToFormat = time;
        if (typeof time === "string" && isTimeFormat(time)) {
            dateToFormat = parse(time, "HH:mm:ss", new Date());
        }
        return format(dateToFormat, "HH:mm");
    } catch {
        return "";
    }
}
