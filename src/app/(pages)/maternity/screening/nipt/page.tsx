import type { Metadata } from "next";
import NiptHero from "@/components/nipt/hero";
import NiptContent from "@/components/nipt/content";

export const metadata: Metadata = {
    title: "NIPT (Non-Invasive Prenatal Test) Hyderabad | AMVI Hospitals",
    description:
        "Non-invasive prenatal testing (NIPT) at AMVI Hospitals, Hyderabad: a blood test that screens for common chromosomal conditions in pregnancy.",
    alternates: { canonical: "/maternity/screening/nipt" },
};

export default function NiptPage() {
    return (
        <main>
            <NiptHero />
            <NiptContent />
        </main>
    );
}