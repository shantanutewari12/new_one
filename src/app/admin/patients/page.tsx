import Header from "@/components/header";
import Data from "./_components/data";
import { UserRole } from "@/server";
import NoAccess from "@/components/no-access";
import { getCurrentUser } from "@/server/actions";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Patients" }];

export default async function PatientsPage() {
    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name !== UserRole.ADMIN) return <NoAccess />;

    return (
        <div>
            <Header breadcrumps={breadcrumps} />

            <div className="flex-1 p-6 px-4">
                <Data />
            </div>
        </div>
    );
}
