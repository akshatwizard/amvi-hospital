import PageHero from '@/shared/page-hero'

export default function HighRiskPregnancyHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="High-Risk Pregnancy — Comprehensive Care for Complex Cases"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "High-Risk Pregnancy" },
            ]}
            image="/images/gallery/private-room-with-tv.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}