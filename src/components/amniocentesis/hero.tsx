import PageHero from '@/shared/page-hero'

export default function AmniocentesisHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Amniocentesis Test — Prenatal Genetic Testing"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Chromosome Test", href: "/maternity" },
                { label: "Amniocentesis" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}