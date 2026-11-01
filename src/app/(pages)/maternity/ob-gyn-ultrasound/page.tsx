import type { Metadata } from "next";
import ObGynUltrasoundHero from "@/components/ob-gyn-ultrasound/hero";
import ObGynUltrasoundContent from "@/components/ob-gyn-ultrasound/content";

export const metadata: Metadata = {
    title: "OB-GYN Ultrasound Scan in Hyderabad | AMVI Hospitals",
    description:
        "Obstetric and gynaecological ultrasound in Hyderabad at AMVI Hospitals, with modern imaging and specialist women's care.",
    alternates: { canonical: "/maternity/ob-gyn-ultrasound" },
};

export default function ObGynUltrasoundPage() {
    return (
        <main>
            <ObGynUltrasoundHero />
            <ObGynUltrasoundContent />
        </main>
    );
}