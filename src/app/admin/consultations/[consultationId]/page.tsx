import PatientDetails from "../_components/patient-details";

interface ConsultationDetailPageProps {
    params: {
        consultationId: string;
    };
}

export default function ConsultationDetailPage({ params }: ConsultationDetailPageProps) {
    const consultationId = parseInt(params.consultationId);

    return (
        <div>
            <PatientDetails consultationId={consultationId} />
        </div>
    );
}
