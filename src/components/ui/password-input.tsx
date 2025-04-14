"use client";

import * as React from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PasswordInput = ({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const disabled = props.value === "" || props.value === undefined || props.disabled;

    return (
        <div className="relative">
            <Input
                type={showPassword ? "text" : "password"}
                className={cn(
                    "[&::-ms-reveal]:hidden [&::-ms-clear]:hidden [&::-ms-reveal]:pointer-events-none [&::-ms-clear]:pointer-events-none [&::-ms-reveal]:invisible [&::-ms-clear]:invisible",
                    "pr-10",
                    className
                )}
                {...props}
            />
            <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={disabled}
            >
                {showPassword && !disabled ? (
                    <LuEye className="h-4 w-4" aria-hidden="true" />
                ) : (
                    <LuEyeOff className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
            </Button>
        </div>
    );
};

export { PasswordInput };
