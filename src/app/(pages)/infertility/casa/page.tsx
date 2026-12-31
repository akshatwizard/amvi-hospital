import type { Metadata } from "next";
import CasaHero from "@/components/casa/hero";
import CasaContent from "@/components/casa/content";

export const metadata: Metadata = {
    title: "CASA Semen Analysis in Hyderabad | AMVI Hospitals",
    description:
        "Computer assisted semen analysis (CASA) at AMVI Hospitals, Hyderabad: detailed male fertility testing using digital imaging and analysis.",
    alternates: { canonical: "/infertility/casa" },
};

export default function CasaPage() {
    return (
        <main>
            <CasaHero />
            <CasaContent />
        </main>
    );
}