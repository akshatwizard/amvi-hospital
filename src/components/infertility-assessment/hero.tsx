import PageHero from '@/shared/page-hero'

export default function InfertilityAssessmentHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Infertility Assessment — Comprehensive Fertility Evaluation"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Infertility Assessment" },
            ]}
            image="/images/gallery/laboratory-analysers.webp"
            imageAlt="Laboratory analysers at AMVI Hospitals"
        />
    )
}