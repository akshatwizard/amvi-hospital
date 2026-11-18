import PageHero from '@/shared/page-hero'

export default function GynaecologyHero() {
    return (
        <PageHero
            eyebrow="Gynaecology"
            title="Gynaecology Services — Comprehensive Women's Health Care"
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gynaecology Services" }]}
            image="/images/gynaecology/endocrine-disorders-overview.jpeg"
            imageAlt="Gynaecologist explaining a scan and an anatomy model to a patient"
        />
    )
}