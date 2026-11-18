import PageHero from '@/shared/page-hero'

export default function HymenoplastyHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Hymenoplasty in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology" },
                { label: "Hymenoplasty" },
            ]}
            image="/images/gallery/operation-theatre-3.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}