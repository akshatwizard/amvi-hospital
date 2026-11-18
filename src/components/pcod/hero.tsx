import PageHero from '@/shared/page-hero'

export default function PcodHero() {
    return (
        <PageHero
            eyebrow="PCOD"
            title="Polycystic Ovarian Disease (PCOD) Treatment in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "PCOD" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}