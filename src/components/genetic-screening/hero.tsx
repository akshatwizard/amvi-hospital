import PageHero from '@/shared/page-hero'

export default function GeneticScreeningHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Preimplantation Genetic Screening (PGS)"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Genetic Screening" },
            ]}
            image="/images/gallery/laboratory-analysers.webp"
            imageAlt="Laboratory analysers at AMVI Hospitals"
        />
    )
}