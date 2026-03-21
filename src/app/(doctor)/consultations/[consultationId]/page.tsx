import { getCurrentUser } from "@/server/actions";
import Data from "./_components/data";
import { UserRole } from "@/server";
import NoAccess from "@/components/no-access";

export default async function PatientDetailsPage({ params }: { params: Promise<{ consultationId: string }> }) {
    const { consultationId: consultationIdString } = await params;
    const consultationId = Number(consultationIdString);

    const user = await getCurrentUser();
    if (!user) return null;

    if (user.details?.role_name !== UserRole.DOCTOR) return <NoAccess />;

    return <Data consultationId={consultationId} />;
}
