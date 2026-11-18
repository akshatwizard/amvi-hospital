import PageHero from '@/shared/page-hero'

export default function OperativeHysteroscopyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Operative Hysteroscopy in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery" },
                { label: "Operative Hysteroscopy" },
            ]}
            image="/images/gallery/operation-theatre-3.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}