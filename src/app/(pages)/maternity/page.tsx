import type { Metadata } from "next";
import MaternityHero from "@/components/maternity-hub/hero";
import MaternityOverview from "@/components/maternity-hub/overview";
import MaternityServices from "@/components/maternity-hub/services";
import MaternityCareSigns from "@/components/maternity-hub/care-signs";
import MaternityJourney from "@/components/maternity-hub/journey";
import MaternityFaq from "@/components/maternity-hub/faq";

export const metadata: Metadata = {
    title: "Maternity & Delivery Care in Hyderabad | AMVI Hospitals",
    description:
        "Maternity care in Hyderabad at AMVI Hospitals: antenatal check-ups, high-risk pregnancy care, 3D/4D scans, and normal, painless and cesarean delivery.",
    alternates: { canonical: "/maternity" },
};

export default function MaternityPage() {
    return (
        <main>
            <MaternityHero />
            <MaternityOverview />
            <MaternityServices />
            <MaternityCareSigns />
            <MaternityJourney />
            <MaternityFaq />
        </main>
    );
}
