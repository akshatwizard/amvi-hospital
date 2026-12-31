import PageHero from '@/shared/page-hero'

export default function VaginalTighteningHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Vaginal Tightening Surgery in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "Vaginal Tightening Surgery" },
            ]}
            image="/images/gallery/laparoscopic-surgery-theatre.webp"
            imageAlt="Laparoscopic surgery theatre at AMVI Hospitals"
        />
    )
}