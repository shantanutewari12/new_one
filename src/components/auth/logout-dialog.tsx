"use client";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import useAuthStore from "@/store/auth";

export default function LogoutDialog() {
    const isOpen = useAuthStore((state) => state.isLogoutConfirmOpen);
    const closeLogoutConfirm = useAuthStore((state) => state.closeLogoutConfirm);
    const logout = useAuthStore((state) => state.logout);

    return (
        <AlertDialog open={isOpen} onOpenChange={(open) => (!open ? closeLogoutConfirm() : {})}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to log out? You will be redirected to the login page.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={logout}>Yes, Logout</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
