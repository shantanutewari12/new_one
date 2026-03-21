import {
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import NavItem from "./nav-item";
import { UsersRound } from "lucide-react";

const home = {
    title: "Home",
    items: [{ icon: <UsersRound />, title: "Consultations", url: "/consultations" }],
};

export default async function NavMenu() {
    const navMenu = [home];

    return (
        <ScrollArea className="flex-1 flex flex-col">
            <SidebarContent className="gap-0">
                {navMenu.map((item) => (
                    <SidebarGroup key={item.title}>
                        <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {item.items.map((navItem) => (
                                    <NavItem key={navItem.title} {...navItem} />
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>
        </ScrollArea>
    );
}
