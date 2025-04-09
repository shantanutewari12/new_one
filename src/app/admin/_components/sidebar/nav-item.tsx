"use client";

import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavItem({ title, url, icon }: { title: string; icon?: React.ReactNode; url: string }) {
    const pathname = usePathname();
    const isActive = url === "/" ? pathname === "/" : pathname.startsWith(url);

    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive}>
                <Link href={url}>
                    {icon}
                    {title}
                </Link>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}
