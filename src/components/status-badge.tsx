import { Badge } from "@/components/ui/badge";

export default function StatusBadge({
    status = "success",
    text = "Text",
}: {
    status?: "success" | "danger";
    text?: string;
}) {
    if (status === "success")
        return (
            <Badge
                variant="outline"
                className="text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-800/50 border-green-300 dark:border-green-700 min-w-16 justify-center"
            >
                {text}
            </Badge>
        );

    if (status === "danger")
        return (
            <Badge
                variant="outline"
                className="text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-800/50 border-red-300 dark:border-red-700 min-w-16 justify-center"
            >
                {text}
            </Badge>
        );

    return null;
}
