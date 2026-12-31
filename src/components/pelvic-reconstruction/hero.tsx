import PageHero from '@/shared/page-hero'

export default function PelvicReconstructionHero() {
    return (
        <PageHero
            eyebrow="Urogynecology"
            title="Pelvic Reconstruction Surgery — Restoring Pelvic Health"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Urogynecology", href: "/gynaecology/uro" },
                { label: "Pelvic Reconstruction" },
            ]}
            image="/images/gallery/operation-theatre-1.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}