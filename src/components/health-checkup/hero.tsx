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
            image="/images/gallery/diagnostic-laboratory.webp"
            imageAlt="Diagnostic laboratory at AMVI Hospitals"
        />
    )
}