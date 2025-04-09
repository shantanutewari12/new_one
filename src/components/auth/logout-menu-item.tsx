"use client";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import useAuthStore from "@/store/auth";
import { LogOut } from "lucide-react";

export default function LogoutMenuItem() {
    const openLogoutConfirm = useAuthStore((state) => state.openLogoutConfirm);
    return (
        <DropdownMenuItem onClick={openLogoutConfirm}>
            <LogOut />
            Log out
        </DropdownMenuItem>
    );
}
