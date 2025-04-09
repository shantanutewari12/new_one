import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import { Fragment, ReactNode } from "react";
import { ThemeSwitcher } from "./theme/theme-toggle";

export default function Header({ breadcrumps }: { breadcrumps: { label: ReactNode; href?: string }[] }) {
    return (
        <header className="flex sticky top-0 bg-background/85 backdrop-blur-sm z-30 h-16 py-4 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2" />
            <Breadcrumb>
                <BreadcrumbList>
                    {breadcrumps.map((item, index) => (
                        <Fragment key={index}>
                            {index > 0 && <BreadcrumbSeparator className="hidden md:block" />}
                            {breadcrumps.length - 1 !== index ? (
                                <BreadcrumbItem className="hidden md:block">
                                    {item.href ? (
                                        <BreadcrumbLink asChild>
                                            <Link href={item.href}>{item.label}</Link>
                                        </BreadcrumbLink>
                                    ) : (
                                        <BreadcrumbPage>{item.label}</BreadcrumbPage>
                                    )}
                                </BreadcrumbItem>
                            ) : (
                                <BreadcrumbItem>
                                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                                </BreadcrumbItem>
                            )}
                        </Fragment>
                    ))}
                </BreadcrumbList>
            </Breadcrumb>

            <div className="ml-auto">
                <ThemeSwitcher />
            </div>
        </header>
    );
}
