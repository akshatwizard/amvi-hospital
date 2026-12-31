import PageHero from '@/shared/page-hero'

export default function OShotHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="O-Shot® — Orgasm Enhancement & Sexual Wellness"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "O-Shot" },
            ]}
            image="/images/gallery/recovery-ward.webp"
            imageAlt="Recovery ward at AMVI Hospitals"
        />
    )
}