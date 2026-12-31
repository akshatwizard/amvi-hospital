import type { Metadata } from "next";
import UterineFibroidsHero from "@/components/uterine-fibroids/hero";
import UterineFibroidsContent from "@/components/uterine-fibroids/content";

export const metadata: Metadata = {
    title: "Uterine Fibroids Treatment in Hyderabad | AMVI Hospitals",
    description:
        "Uterine fibroids diagnosis and treatment in Hyderabad, from medicines to laparoscopic myomectomy, led by Dr. Shaivalini Kamarapu.",
    alternates: { canonical: "/gynaecology/uterine-fibroids" },
};

export default function UterineFibroidsPage() {
    return (
        <main>
            <UterineFibroidsHero />
            <UterineFibroidsContent />
        </main>
    );
}