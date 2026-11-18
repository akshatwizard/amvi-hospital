import PageHero from '@/shared/page-hero'

export default function DiagnosticLaparoscopyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Diagnostic Laparoscopy in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery" },
                { label: "Diagnostic Laparoscopy" },
            ]}
            image="/images/gallery/operation-theatre-2.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}