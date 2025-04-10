import Header from "@/components/header";
import NoAccess from "@/components/no-access";
import { UserRole } from "@/server/types";
import Data from "./_components/data";
import { getCurrentUser } from "@/server/actions";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Medications" }];

export default async function PatientsPage() {
    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name !== UserRole.DOCTOR) return <NoAccess />;

    const doctorId = user.doctorId;
    if (!doctorId) return null;

    return (
        <div>
            <Header breadcrumps={breadcrumps} />

            <div className="flex-1 p-6 px-4">
                <Data doctorId={doctorId} />
            </div>
        </div>
    );
}
