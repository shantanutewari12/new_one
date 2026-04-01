import PatientDetails from "../_components/patient-details";

export default async function ConsultationDetailPage({ params }: { params: { consultationId: string } }) {
    const consultationId = parseInt(params.consultationId);

    return (
        <div>
            <PatientDetails consultationId={consultationId} />
        </div>
    );
}
