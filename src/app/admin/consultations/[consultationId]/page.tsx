import PatientDetails from "../_components/patient-details";

export default async function ConsultationDetailPage({ params }: { params: Promise<{ consultationId: string }> }) {
    const { consultationId: consultationIdString } = await params;
    const consultationId = parseInt(consultationIdString);

    return (
        <div>
            <PatientDetails consultationId={consultationId} />
        </div>
    );
}
