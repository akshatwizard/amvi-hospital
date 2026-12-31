import PageHero from "@/shared/page-hero";

export default function NiptHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Non-Invasive Prenatal Testing (NIPT)"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Chromosome Test", href: "/maternity" },
                { label: "NIPT" },
            ]}
            image="/images/gallery/laboratory-analysers.webp"
            imageAlt="Laboratory analysers at AMVI Hospitals"
        />
    );
}