import { redirect } from "next/navigation";
import { getCurrentUser } from "@/server/actions";
import { UserRole } from "@/server";
import NoAccess from "@/components/no-access";

export default async function AdminPage() {
    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name !== UserRole.ADMIN) return <NoAccess />;

    redirect("/admin/patients");
}
