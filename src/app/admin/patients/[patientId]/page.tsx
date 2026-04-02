import NoAccess from "@/components/no-access";
import Data from "./_components/data";
import { UserRole } from "@/server";
import { getCurrentUser } from "@/server/actions";

export default async function PatientDetailsPage({ params }: { params: Promise<{ patientId: string }> }) {
    const { patientId: patientIdString } = await params;
    const patientId = Number(patientIdString);

    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name !== UserRole.ADMIN) return <NoAccess />;

    return <Data patientId={patientId} />;
}
