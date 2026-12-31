import type { Metadata } from "next";
import EndometriosisHero from "@/components/endometriosis/hero";
import EndometriosisContent from "@/components/endometriosis/content";

export const metadata: Metadata = {
    title: "Endometriosis Treatment in Hyderabad | AMVI Hospitals",
    description:
        "Endometriosis diagnosis and treatment in Hyderabad: hormonal therapy, laparoscopic surgery and fertility-focused care with Dr. Shaivalini Kamarapu.",
    alternates: { canonical: "/gynaecology/endometriosis" },
};

export default function EndometriosisPage() {
    return (
        <main>
            <EndometriosisHero />
            <EndometriosisContent />
        </main>
    );
}