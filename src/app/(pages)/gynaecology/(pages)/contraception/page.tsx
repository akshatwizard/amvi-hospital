import type { Metadata } from "next";
import ContraceptionHero from "@/components/contraception/hero";
import ContraceptionContent from "@/components/contraception/content";

export const metadata: Metadata = {
    title: "Contraception & Birth Control in Hyderabad | AMVI Hospitals",
    description:
        "Personal guidance on birth control in Hyderabad: pills, IUDs, implants, injections and permanent options, with Dr. Shaivalini Kamarapu at AMVI Hospitals.",
    alternates: { canonical: "/gynaecology/contraception" },
};

export default function ContraceptionPage() {
    return (
        <main>
            <ContraceptionHero />
            <ContraceptionContent />
        </main>
    );
}