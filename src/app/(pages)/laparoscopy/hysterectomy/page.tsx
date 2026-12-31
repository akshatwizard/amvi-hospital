import type { Metadata } from "next";
import LaparoscopicHysterectomyHero from "@/components/laparoscopic-hysterectomy/hero";
import LaparoscopicHysterectomyContent from "@/components/laparoscopic-hysterectomy/content";

export const metadata: Metadata = {
    title: "Laparoscopic Hysterectomy in Hyderabad | AMVI Hospitals",
    description:
        "Laparoscopic hysterectomy at AMVI Hospitals, Hyderabad: smaller incisions, faster recovery and surgical care from Dr. Shaivalini Kamarapu.",
    alternates: { canonical: "/laparoscopy/hysterectomy" },
};

export default function LaparoscopicHysterectomyPage() {
    return (
        <main>
            <LaparoscopicHysterectomyHero />
            <LaparoscopicHysterectomyContent />
        </main>
    );
}