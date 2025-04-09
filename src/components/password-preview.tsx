"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { EyeOff, Copy, Eye } from "lucide-react";

export default function PasswordPreview({ password }: { password: string }) {
    const [showPassword, setShowPassword] = useState(false);

    const onTogglePassword = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        setShowPassword((prev) => !prev);
    };

    const onCopyPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        if (navigator.clipboard) {
            navigator.clipboard.writeText(password);
            toast.success("Password copied");
        } else {
            toast.error("Clipboard is not supported");
        }
    };

    return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-1">
            <Button onClick={onTogglePassword} variant="ghost" size="sm" className="h-7">
                <span className="font-mono">{showPassword ? password : "••••••"}</span>
                {showPassword ? <Eye /> : <EyeOff />}
            </Button>

            <Button variant="ghost" size="icon" className="size-7" onClick={onCopyPassword}>
                <Copy />
            </Button>
        </div>
    );
}
