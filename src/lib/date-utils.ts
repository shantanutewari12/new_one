import { format } from "date-fns";

export function formatDate(date?: string | null): string {
    if (!date) return "";
    try {
        return format(new Date(date), "d MMM yyyy");
    } catch {
        return "";
    }
}
