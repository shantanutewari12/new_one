import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./_components/sidebar";
import LogoutDialog from "@/components/auth/logout-dialog";

export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SidebarProvider>
                <AppSidebar />
                <SidebarInset>{children}</SidebarInset>
            </SidebarProvider>
            <LogoutDialog />
        </>
    );
}
