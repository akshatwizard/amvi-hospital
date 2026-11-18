import PageHero from '@/shared/page-hero'

export default function PcosHero() {
    return (
        <PageHero
            eyebrow="PCOS"
            title="PCOS Treatment in Hyderabad — Expert Care at AMVI Hospitals"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "PCOS" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}