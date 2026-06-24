import { signOut } from "next-auth/react";
import { create } from "zustand";

interface AuthState {
    isLogoutConfirmOpen: boolean;

    // actions
    openLogoutConfirm: () => void;
    closeLogoutConfirm: () => void;
    logout: () => void;
}

const useAuthStore = create<AuthState>()((set) => ({
    isLogoutConfirmOpen: false,

    openLogoutConfirm: () => set({ isLogoutConfirmOpen: true }),
    closeLogoutConfirm: () => set({ isLogoutConfirmOpen: false }),
    logout: async () => {
        set({ isLogoutConfirmOpen: false });
        await signOut({ redirectTo: "/auth/login" });
    },
}));

export default useAuthStore;
