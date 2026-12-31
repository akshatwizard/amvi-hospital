import type { Metadata } from "next";
import ProlapseHero from "@/components/prolapse/hero";
import ProlapseContent from "@/components/prolapse/content";

export const metadata: Metadata = {
    title: "Pelvic Organ Prolapse Treatment Hyderabad | AMVI Hospitals",
    description:
        "Pelvic organ prolapse treatment in Hyderabad at AMVI Hospitals: types, causes, symptoms, and non-surgical and surgical treatment options.",
    alternates: { canonical: "/gynaecology/uro/prolapse" },
};

export default function ProlapsePage() {
    return (
        <main>
            <ProlapseHero />
            <ProlapseContent />
        </main>
    );
}