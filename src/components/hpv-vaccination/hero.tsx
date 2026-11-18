import PageHero from '@/shared/page-hero'

export default function HpvVaccinationHero() {
    return (
        <PageHero
            eyebrow="HPV Vaccination"
            title="HPV Vaccination & Cervical Cancer Prevention"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "HPV Vaccination" },
            ]}
            image="/images/gallery/private-patient-room.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}