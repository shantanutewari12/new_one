import Header from "@/components/header";
import Data from "./_components/data";
import { UserRole } from "@/server";
import { getCurrentUser } from "@/server/actions";
import NoAccess from "@/components/no-access";

const breadcrumps = [{ label: "Home", href: "#" }, { label: "Consultations" }];

export default async function Consultations() {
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
