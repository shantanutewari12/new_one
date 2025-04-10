import Data from "./_components/data";

export default async function PatientDetailsPage({ params }: { params: Promise<{ consultationId: string }> }) {
    const { consultationId: consultationIdString } = await params;
    const consultationId = Number(consultationIdString);

    return <Data consultationId={consultationId} />;
}
