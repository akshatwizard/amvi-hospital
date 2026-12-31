import PageHero from '@/shared/page-hero'

export default function ClitoralHoodReductionHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Clitoral Hood Reduction in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "Clitoral Hood Reduction" },
            ]}
            image="/images/gallery/private-patient-room.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}