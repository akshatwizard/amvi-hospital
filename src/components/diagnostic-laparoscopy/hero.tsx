import PageHero from '@/shared/page-hero'

export default function DiagnosticLaparoscopyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Diagnostic Laparoscopy in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery", href: "/laparoscopy" },
                { label: "Diagnostic Laparoscopy" },
            ]}
            image="/images/gallery/operation-theatre-laparoscopy-tower.webp"
            imageAlt="Operation theatre with laparoscopy equipment at AMVI Hospitals"
        />
    )
}