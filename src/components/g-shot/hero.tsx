import PageHero from '@/shared/page-hero'

export default function GShotHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="G-Shot® — Non-Surgical Vaginal Rejuvenation"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "G-Shot" },
            ]}
            image="/images/gallery/ward-beds.webp"
            imageAlt="Ward at AMVI Hospitals"
        />
    )
}