"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";
import { HiMagnifyingGlass } from "react-icons/hi2";

export default function SearchFilter({
    onChange,
    value,
    className,
    placeholder = "Search",
    disabled = false,
}: {
    value?: string;
    onChange?: (value: string) => void;
    className?: string;
    placeholder?: string;
    disabled?: boolean;
}) {
    const [search, setSearch] = useState("");

    const debouncedSearch = useDebounce(search, 400);

    useEffect(() => {
        onChange?.(debouncedSearch);
    }, [debouncedSearch, onChange]);

    useEffect(() => {
        setSearch(value || "");
    }, [value]);

    return (
        <div className="relative">
            <Input
                className={cn("w-full sm:max-w-sm pl-9", className)}
                placeholder={placeholder}
                value={search}
                disabled={disabled}
                onChange={(e) => setSearch(e.target.value)}
            />
            <HiMagnifyingGlass className="absolute left-2.5 size-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        </div>
    );
}
