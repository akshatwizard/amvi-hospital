import PageHero from '@/shared/page-hero'

export default function HealthCheckupHero() {
    return (
        <PageHero
            eyebrow="Health Checkup"
            title="Preventive Health Checkups for Women"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "Health Checkup" },
            ]}
            image="/images/gallery/laboratory-analysers.webp"
            imageAlt="Laboratory analysers at AMVI Hospitals"
        />
    )
}