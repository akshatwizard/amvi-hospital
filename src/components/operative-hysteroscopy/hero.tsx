import PageHero from '@/shared/page-hero'

export default function OperativeHysteroscopyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Operative Hysteroscopy in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery", href: "/laparoscopy" },
                { label: "Operative Hysteroscopy" },
            ]}
            image="/images/gallery/operation-theatre-surgical-lights.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}