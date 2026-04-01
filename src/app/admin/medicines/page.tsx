import Header from "@/components/header";
import Data from "./_components/data";
import { UserRole } from "@/server";
import NoAccess from "@/components/no-access";
import { getCurrentUser } from "@/server/actions";

const breadcrumbs = [{ label: "Home", href: "#" }, { label: "Medicines" }];

export default async function MedicinesPage() {
    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name !== UserRole.ADMIN) return <NoAccess />;

    return (
        <div>
            <Header breadcrumps={breadcrumbs} />

            <div className="flex-1 p-6 px-4">
                <Data />
            </div>
        </div>
    );
}
