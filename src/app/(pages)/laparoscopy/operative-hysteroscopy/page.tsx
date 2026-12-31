import type { Metadata } from "next";
import OperativeHysteroscopyHero from "@/components/operative-hysteroscopy/hero";
import OperativeHysteroscopyContent from "@/components/operative-hysteroscopy/content";

export const metadata: Metadata = {
    title: "Operative Hysteroscopy in Hyderabad | AMVI Hospitals",
    description:
        "Operative hysteroscopy at AMVI Hospitals, Hyderabad: finding and treating fibroids, polyps, adhesions and abnormal bleeding in one procedure.",
    alternates: { canonical: "/laparoscopy/operative-hysteroscopy" },
};

export default function OperativeHysteroscopyPage() {
    return (
        <main>
            <OperativeHysteroscopyHero />
            <OperativeHysteroscopyContent />
        </main>
    );
}