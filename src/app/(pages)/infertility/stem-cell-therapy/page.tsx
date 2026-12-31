import type { Metadata } from "next";
import TreatmentPage from "@/components/treatment/treatment-page";
import { stemCellTherapy } from "@/constants/new-treatments";

export const metadata: Metadata = {
    title: "Stem Cell Therapy in Fertility Care | AMVI Hospitals Hyderabad",
    description:
        "Stem cell therapy for very low egg reserve, thin endometrium and Asherman's syndrome: how it works, what the evidence says and the alternatives.",
    alternates: { canonical: "/infertility/stem-cell-therapy" },
};

export default function InfertilityStemCellTherapyPage() {
    return <TreatmentPage content={stemCellTherapy} />;
}
