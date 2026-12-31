import type { Metadata } from "next";
import AzoospermiaHero from "@/components/azoospermia/hero";
import AzoospermiaContent from "@/components/azoospermia/content";

export const metadata: Metadata = {
    title: "Azoospermia Treatment in Hyderabad | AMVI Hospitals",
    description:
        "Azoospermia (zero sperm count) diagnosis and treatment at AMVI Hospitals, Hyderabad: hormonal therapy, surgery and sperm retrieval with IVF-ICSI.",
    alternates: { canonical: "/infertility/male/azoospermia" },
};

export default function AzoospermiaPage() {
    return (
        <main>
            <AzoospermiaHero />
            <AzoospermiaContent />
        </main>
    );
}