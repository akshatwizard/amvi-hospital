import PageHero from '@/shared/page-hero'

export default function ProlapseHero() {
    return (
        <PageHero
            eyebrow="Urogynecology"
            title="Prolapse Treatment — Pelvic Organ Prolapse Repair"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Urogynecology", href: "/gynaecology/uro" },
                { label: "Prolapse" },
            ]}
            image="/images/gallery/operation-theatre-2.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}