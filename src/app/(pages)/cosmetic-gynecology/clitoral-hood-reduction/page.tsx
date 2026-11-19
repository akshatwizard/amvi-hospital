import type { Metadata } from "next";
import ClitoralHoodReductionHero from "@/components/clitoral-hood-reduction/hero";
import ClitoralHoodReductionContent from "@/components/clitoral-hood-reduction/content";

export const metadata: Metadata = {
    title: "Clitoral Hood Reduction in Hyderabad | AMVI Hospitals",
    description:
        "Clitoral hood reduction surgery in Hyderabad at AMVI Hospitals, part of our cosmetic gynaecology care, with a private consultation first.",
    alternates: { canonical: "/cosmetic-gynecology/clitoral-hood-reduction" },
};

export default function ClitoralHoodReductionPage() {
    return (
        <main>
            <ClitoralHoodReductionHero />
            <ClitoralHoodReductionContent />
        </main>
    );
}