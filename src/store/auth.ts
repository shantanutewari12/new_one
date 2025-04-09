import { handleLogout } from "@/server/actions";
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
        await handleLogout();
        set({ isLogoutConfirmOpen: false });
    },
}));

export default useAuthStore;
