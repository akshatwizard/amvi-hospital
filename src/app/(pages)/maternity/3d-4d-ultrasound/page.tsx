import type { Metadata } from "next";
import UltrasoundHero from "@/components/3d-4d-ultrasound/hero";
import UltrasoundContent from "@/components/3d-4d-ultrasound/content";

export const metadata: Metadata = {
    title: "3D 4D Ultrasound Scan in Hyderabad | AMVI Hospitals",
    description:
        "3D and 4D ultrasound scans in Hyderabad at AMVI Hospitals, with modern imaging for accurate pregnancy and fetal health monitoring.",
    alternates: { canonical: "/maternity/3d-4d-ultrasound" },
};

export default function UltrasoundPage() {
    return (
        <main>
            <UltrasoundHero />
            <UltrasoundContent />
        </main>
    );
}