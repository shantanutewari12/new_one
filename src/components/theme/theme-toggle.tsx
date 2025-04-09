"use client";

import * as React from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeSwitcher() {
    const { setTheme, resolvedTheme } = useTheme();

    const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

    return (
        <Button variant="ghost" onClick={toggleTheme} className="justify-center" size="icon">
            <span className="relative size-5">
                <SunIcon className="h-full w-full absolute -translate-y-1/2 top-1/2 left-1/2 -translate-x-1/2 rotate-0 scale-100 transition-all duration-700 dark:-rotate-90 dark:scale-0" />
                <MoonIcon className="h-full w-full absolute -translate-y-1/2 top-1/2 left-1/2 -translate-x-1/2 rotate-90 scale-0 transition-all duration-700 dark:rotate-0 dark:scale-100" />
            </span>
        </Button>
    );
}
