import PageHero from '@/shared/page-hero'

export default function AdenomyosisHero() {
    return (
        <PageHero
            eyebrow="Adenomyosis"
            title="Adenomyosis Treatment in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "Adenomyosis" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}