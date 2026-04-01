import NoAccess from "@/components/no-access";
import { UserRole } from "@/server";
import { getCurrentUser } from "@/server/actions";
import { redirect } from "next/navigation";

export default async function Home() {
    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name === UserRole.ADMIN) {
        redirect("/admin/patients");
    }

    if (user.details?.role_name === UserRole.DOCTOR) {
        redirect("/consultations");
    }

    return <NoAccess />;
}
