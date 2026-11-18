import PageHero from '@/shared/page-hero'

export default function HighRiskPregnancyHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="High-Risk Pregnancy — Comprehensive Care for Complex Cases"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity" },
                { label: "High-Risk Pregnancy" },
            ]}
            image="/images/gallery/ward-beds.webp"
            imageAlt="Ward at AMVI Hospitals"
        />
    )
}