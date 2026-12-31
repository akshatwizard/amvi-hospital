import type { Metadata } from "next";
import InfertilityHero from "@/components/infertility/hero";
import InfertilityContent from "@/components/infertility/content";

export const metadata: Metadata = {
    title: "Infertility Treatment in Hyderabad | AMVI Hospitals",
    description:
        "Infertility tests and treatment at AMVI Hospitals, Hyderabad: assessment for both partners, male and female fertility care, IUI, IVF and ICSI.",
    alternates: { canonical: "/infertility" },
};

export default function InfertilityPage() {
    return (
        <main>
            <InfertilityHero />
            <InfertilityContent />
        </main>
    );
}